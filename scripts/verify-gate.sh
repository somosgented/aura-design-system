#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

TSX=("$ROOT/node_modules/.bin/tsx")
if [[ ! -x "${TSX[0]}" ]]; then
  TSX=(pnpm exec tsx)
fi

VERIFY_BASE_REF="${VERIFY_BASE_REF:-origin/canary}"
ALLOW_E2E_DELETIONS="${VERIFY_GATE_ALLOW_E2E_DELETIONS:-0}"
ALLOW_SENSITIVE_EDITS="${VERIFY_GATE_ALLOW_SENSITIVE_EDITS:-0}"
EVIDENCE_ROOT="$ROOT/.verify-gate"

STARTED_AT="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
STARTED_EPOCH="$(date +%s)"
SHORT_SHA="$(git rev-parse --short HEAD)"
RUN_ID="$(date -u +"%Y%m%dT%H%M%SZ")-${SHORT_SHA}"
EVIDENCE_DIR="${EVIDENCE_ROOT}/${RUN_ID}"
mkdir -p "$EVIDENCE_DIR"

INITIAL_HEAD="$(git rev-parse HEAD)"
BUILD_EXIT=1
E2E_EXIT=1
BUILD_MS=0
E2E_MS=0
SEALED=0

GUARDS_JSON="$EVIDENCE_DIR/guards.json"
echo '{}' >"$GUARDS_JSON"

log() {
  printf '%s\n' "$*" | tee -a "$EVIDENCE_DIR/gate.log" >/dev/null
  printf '%s\n' "$*"
}

set_guard() {
  local name="$1"
  local status="$2"
  local detail="${3:-}"
  GUARD_NAME="$name" GUARD_STATUS="$status" GUARD_DETAIL="$detail" GUARDS_JSON="$GUARDS_JSON" \
    "${TSX[@]}" -e '
      import { readFileSync, writeFileSync } from "node:fs";
      const path = process.env.GUARDS_JSON!;
      const data = JSON.parse(readFileSync(path, "utf8"));
      const entry: Record<string, unknown> = { status: process.env.GUARD_STATUS };
      if (process.env.GUARD_DETAIL) entry.detail = process.env.GUARD_DETAIL;
      data[process.env.GUARD_NAME!] = entry;
      writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
    '
}

is_sensitive_path() {
  local path="$1"
  case "$path" in
    scripts/verify-gate|scripts/verify-gate.*|scripts/verify-gate-*)
      return 0
      ;;
    .github/workflows/*)
      return 0
      ;;
    playwright.config|playwright.config.*|*/playwright.config|*/playwright.config.*)
      return 0
      ;;
  esac
  return 1
}

is_e2e_path() {
  local path="$1"
  case "$path" in
    */e2e/*|*.spec.ts|*.spec.tsx|*.spec.js|*.spec.jsx|*.test.ts|*.test.tsx|*.test.js|*.test.jsx)
      return 0
      ;;
  esac
  return 1
}

seal_and_exit() {
  local code="$1"
  if [[ "$SEALED" == "1" ]]; then
    exit "$code"
  fi
  SEALED=1
  trap - ERR

  local finished_at finished_epoch duration_ms final_head
  finished_at="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
  finished_epoch="$(date +%s)"
  duration_ms="$(( (finished_epoch - STARTED_EPOCH) * 1000 ))"
  final_head="$(git rev-parse HEAD 2>/dev/null || echo "unknown")"

  if [[ "$final_head" != "$INITIAL_HEAD" ]]; then
    set_guard "headInvariant" "FAIL" "FINAL_HEAD!=INITIAL_HEAD" || true
    code=1
  elif [[ -n "$(git status --porcelain 2>/dev/null || true)" ]]; then
    set_guard "headInvariant" "FAIL" "working tree dirty after gate" || true
    code=1
  else
    set_guard "headInvariant" "PASS" "FINAL_HEAD==INITIAL_HEAD and clean tree" || true
  fi

  local input_json="$EVIDENCE_DIR/verdict.input.json"
  GUARDS_JSON="$GUARDS_JSON" INPUT_JSON="$input_json" \
  INITIAL_HEAD="$INITIAL_HEAD" FINAL_HEAD="$final_head" BASE_REF="$VERIFY_BASE_REF" \
  STARTED_AT="$STARTED_AT" FINISHED_AT="$finished_at" DURATION_MS="$duration_ms" \
  BUILD_EXIT="$BUILD_EXIT" BUILD_MS="$BUILD_MS" \
  E2E_EXIT="$E2E_EXIT" E2E_MS="$E2E_MS" \
  REPORT_PATH="$EVIDENCE_DIR/playwright-report.json" \
  EVIDENCE_DIR="$EVIDENCE_DIR" \
  ALLOW_E2E_DELETIONS="$ALLOW_E2E_DELETIONS" \
  ALLOW_SENSITIVE_EDITS="$ALLOW_SENSITIVE_EDITS" \
    "${TSX[@]}" -e '
      import { readFileSync, writeFileSync, existsSync } from "node:fs";
      const guards = existsSync(process.env.GUARDS_JSON!)
        ? JSON.parse(readFileSync(process.env.GUARDS_JSON!, "utf8"))
        : {};
      const payload = {
        initialHead: process.env.INITIAL_HEAD,
        finalHead: process.env.FINAL_HEAD,
        baseRef: process.env.BASE_REF,
        startedAt: process.env.STARTED_AT,
        finishedAt: process.env.FINISHED_AT,
        durationMs: Number(process.env.DURATION_MS),
        guards,
        build: {
          exitCode: Number(process.env.BUILD_EXIT),
          durationMs: Number(process.env.BUILD_MS),
        },
        e2e: {
          reportPath: process.env.REPORT_PATH,
          exitCode: Number(process.env.E2E_EXIT),
          durationMs: Number(process.env.E2E_MS),
        },
        allowFlags: {
          allowE2eDeletions: process.env.ALLOW_E2E_DELETIONS === "1",
          allowSensitiveEdits: process.env.ALLOW_SENSITIVE_EDITS === "1",
        },
        evidenceDir: process.env.EVIDENCE_DIR,
      };
      writeFileSync(process.env.INPUT_JSON!, JSON.stringify(payload, null, 2) + "\n");
    '

  if [[ ! -f "$EVIDENCE_DIR/playwright-report.json" ]]; then
    printf '%s\n' '{"stats":{"expected":0,"unexpected":0,"flaky":0,"skipped":0},"suites":[],"errors":[{"message":"missing playwright report"}]}' \
      >"$EVIDENCE_DIR/playwright-report.json"
  fi

  set +e
  "${TSX[@]}" "$ROOT/scripts/verify-gate-parse.ts" --input "$input_json" \
    >"$EVIDENCE_DIR/parse-stdout.json.tmp" 2>"$EVIDENCE_DIR/parse-stderr.log"
  local parse_code=$?
  set -e
  mv -f "$EVIDENCE_DIR/parse-stdout.json.tmp" "$EVIDENCE_DIR/parse-stdout.json"
  if [[ $parse_code -ne 0 ]]; then
    code=1
  fi

  set +e
  "${TSX[@]}" "$ROOT/scripts/verify-gate-parse.ts" --seal "$EVIDENCE_DIR" \
    >>"$EVIDENCE_DIR/parse-stderr.log" 2>&1
  local seal_code=$?
  set -e
  if [[ $seal_code -ne 0 ]]; then
    code=1
  fi

  if [[ -f "$EVIDENCE_DIR/verdict.json" ]]; then
    local verdict
    verdict="$("${TSX[@]}" -e 'import { readFileSync } from "node:fs"; const v=JSON.parse(readFileSync(process.argv[1],"utf8")); process.stdout.write(v.verdict);' "$EVIDENCE_DIR/verdict.json")"
    printf '%s\n' "verdict: $verdict (evidence: $EVIDENCE_DIR)"
  else
    printf '%s\n' "verdict: FAIL (missing verdict.json)"
    code=1
  fi

  exit "$code"
}

fail() {
  log "FAIL: $*"
  set_guard "fatal" "FAIL" "$*" || true
  seal_and_exit 1
}

trap 'seal_and_exit 1' ERR

log "verify-gate start run=$RUN_ID head=$INITIAL_HEAD base=$VERIFY_BASE_REF"

if [[ -n "$(git status --porcelain)" ]]; then
  fail "working tree is dirty; commit or clean before verify:gate"
fi
set_guard "cleanTree" "PASS" "git status --porcelain empty"

if ! git rev-parse --verify "$VERIFY_BASE_REF" >/dev/null 2>&1; then
  fail "base ref missing: $VERIFY_BASE_REF"
fi

if git merge-base --is-ancestor "$VERIFY_BASE_REF" HEAD; then
  set_guard "baseAncestor" "PASS" "$VERIFY_BASE_REF is ancestor of HEAD"
else
  DETACHED=0
  if ! git symbolic-ref -q HEAD >/dev/null; then
    DETACHED=1
  fi
  if [[ "$(git rev-parse --is-shallow-repository)" == "true" || "$DETACHED" == "1" ]]; then
    set +e
    git fetch --no-tags --deepen=200 origin "$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo HEAD)" >/dev/null 2>&1
    git fetch --no-tags --deepen=200 origin "${VERIFY_BASE_REF#origin/}" >/dev/null 2>&1
    set -e
    if git merge-base --is-ancestor "$VERIFY_BASE_REF" HEAD; then
      set_guard "baseAncestor" "PASS" "ancestor after deepen fetch"
    else
      fail "shallow/detached: cannot prove $VERIFY_BASE_REF is ancestor of HEAD (fail-closed)"
    fi
  else
    fail "$VERIFY_BASE_REF is not an ancestor of HEAD"
  fi
fi

mapfile -t scan_paths < <(git ls-files 'apps/www/e2e' 'apps/www/playwright.config.ts' 'apps/www/playwright.config.*' | sort -u)
if [[ ${#scan_paths[@]} -eq 0 ]]; then
  fail "no e2e/playwright files found to scan"
fi

ANTI_PATTERN='(\.only\(|test\.only|describe\.only|\bfit\(|\bfdescribe\(|\.skip\(|test\.skip|test\.fixme|\bxit\(|\bxdescribe\(|--grep\b|grep\s*:|grepInvert\s*:|testIgnore\s*:|maxFailures\s*:|continue-on-error)'
HIT_FILE="$EVIDENCE_DIR/anti-cheat-hits.txt"
DIFF_HIT="$EVIDENCE_DIR/anti-cheat-diff-hits.txt"
: >"$HIT_FILE"
: >"$DIFF_HIT"
set +e
grep -nE "$ANTI_PATTERN" -- "${scan_paths[@]}" >"$HIT_FILE" 2>/dev/null || true
git diff -U0 "$VERIFY_BASE_REF"...HEAD -- apps/www/e2e apps/www/playwright.config.ts apps/www/package.json \
  | grep -nE "$ANTI_PATTERN" >"$DIFF_HIT" 2>/dev/null || true
set -e

if [[ -s "$HIT_FILE" || -s "$DIFF_HIT" ]]; then
  fail "anti-cheat: focused/skipped/filtered tests or relaxed runner knobs detected"
fi
set_guard "antiCheatFocusSkipFilter" "PASS" "no focused skip or filter knobs"

DELETED_E2E="$EVIDENCE_DIR/deleted-e2e.txt"
: >"$DELETED_E2E"
while IFS=$'\t' read -r status path; do
  [[ "$status" == "D" ]] || continue
  if is_e2e_path "$path"; then
    printf '%s\n' "$path" >>"$DELETED_E2E"
  fi
done < <(git diff --name-status "$VERIFY_BASE_REF"...HEAD)

if [[ -s "$DELETED_E2E" ]]; then
  if [[ "$ALLOW_E2E_DELETIONS" == "1" ]]; then
    set_guard "e2eDeletions" "PASS" "allowlisted via VERIFY_GATE_ALLOW_E2E_DELETIONS=1"
  else
    fail "e2e test files deleted vs $VERIFY_BASE_REF (set VERIFY_GATE_ALLOW_E2E_DELETIONS=1 to allow)"
  fi
else
  set_guard "e2eDeletions" "PASS" "no deleted e2e files"
fi

SENSITIVE_HITS="$EVIDENCE_DIR/sensitive-edits.txt"
BOOTSTRAP_ADDS="$EVIDENCE_DIR/verify-gate-bootstrap.txt"
: >"$SENSITIVE_HITS"
: >"$BOOTSTRAP_ADDS"
while IFS=$'\t' read -r status path; do
  if is_sensitive_path "$path"; then
    printf '%s\t%s\n' "$status" "$path" >>"$SENSITIVE_HITS"
    if [[ "$status" == "A" && "$path" == scripts/verify-gate* ]]; then
      if ! git cat-file -e "$VERIFY_BASE_REF:$path" 2>/dev/null; then
        printf '%s\n' "$path" >>"$BOOTSTRAP_ADDS"
      fi
    fi
  fi
done < <(git diff --name-status "$VERIFY_BASE_REF"...HEAD)

if [[ -s "$SENSITIVE_HITS" ]]; then
  NON_BOOTSTRAP="$EVIDENCE_DIR/sensitive-non-bootstrap.txt"
  : >"$NON_BOOTSTRAP"
  while IFS=$'\t' read -r status path; do
    if [[ "$status" == "A" && "$path" == scripts/verify-gate* ]] && grep -qxF "$path" "$BOOTSTRAP_ADDS"; then
      continue
    fi
    printf '%s\t%s\n' "$status" "$path" >>"$NON_BOOTSTRAP"
  done <"$SENSITIVE_HITS"

  if [[ -s "$BOOTSTRAP_ADDS" ]]; then
    set_guard "verifyGateBootstrap" "PASS" "first introduction of scripts/verify-gate* vs $VERIFY_BASE_REF"
  fi

  if [[ -s "$NON_BOOTSTRAP" ]]; then
    if [[ "$ALLOW_SENSITIVE_EDITS" == "1" ]]; then
      set_guard "sensitiveFiles" "PASS" "allowlisted via VERIFY_GATE_ALLOW_SENSITIVE_EDITS=1"
    else
      fail "sensitive file edits vs $VERIFY_BASE_REF (scripts/verify-gate*, .github/workflows/*, playwright.config*)"
    fi
  else
    set_guard "sensitiveFiles" "PASS" "only verify-gate self-bootstrap additions"
  fi
else
  set_guard "sensitiveFiles" "PASS" "no sensitive path edits"
  set_guard "verifyGateBootstrap" "PASS" "not applicable"
fi

WWW_DIR="$ROOT/apps/www"
REPORT_JSON="$EVIDENCE_DIR/playwright-report.json"
CONFIG_OVERRIDE="$EVIDENCE_DIR/playwright.gate.config.ts"
WWW_JSON="$("${TSX[@]}" -e 'process.stdout.write(JSON.stringify(process.argv[1]))' "$WWW_DIR")"
REPORT_JSON_LIT="$("${TSX[@]}" -e 'process.stdout.write(JSON.stringify(process.argv[1]))' "$REPORT_JSON")"
cat >"$CONFIG_OVERRIDE" <<EOF
import { defineConfig, devices } from "@playwright/test";

const www = ${WWW_JSON};
const report = ${REPORT_JSON_LIT};
const port = 4010;
const baseURL = \`http://127.0.0.1:\${port}\`;

export default defineConfig({
  testDir: \`\${www}/e2e\`,
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: [
    ["list"],
    ["json", { outputFile: report }],
  ],
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "node scripts/start-e2e.mjs",
    cwd: www,
    env: { HOSTNAME: "127.0.0.1", PORT: String(port) },
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
EOF

log "build: pnpm --filter @aura-design/www build"
BUILD_START="$(date +%s)"
set +e
CI=1 NODE_OPTIONS="${NODE_OPTIONS:+$NODE_OPTIONS }--max-old-space-size=${VERIFY_GATE_NODE_MAX_OLD_SPACE_SIZE:-8192}" \
  pnpm --filter @aura-design/www build >"$EVIDENCE_DIR/build.log" 2>&1
BUILD_EXIT=$?
set -e
BUILD_MS="$(( ($(date +%s) - BUILD_START) * 1000 ))"
if [[ $BUILD_EXIT -ne 0 ]]; then
  set_guard "build" "FAIL" "exit $BUILD_EXIT"
  fail "www build failed (exit $BUILD_EXIT); see $EVIDENCE_DIR/build.log"
fi
set_guard "build" "PASS" "exit 0"

log "e2e: playwright against built www"
E2E_START="$(date +%s)"
set +e
(
  cd "$WWW_DIR"
  CI=1 pnpm exec playwright test --config="$CONFIG_OVERRIDE"
) >"$EVIDENCE_DIR/e2e.log" 2>&1
E2E_EXIT=$?
set -e
E2E_MS="$(( ($(date +%s) - E2E_START) * 1000 ))"

if [[ $E2E_EXIT -ne 0 ]]; then
  set_guard "e2eExit" "FAIL" "exit $E2E_EXIT"
else
  set_guard "e2eExit" "PASS" "exit 0"
fi

if [[ ! -f "$REPORT_JSON" ]]; then
  fail "playwright JSON report missing at $REPORT_JSON"
fi
set_guard "e2eReport" "PASS" "playwright-report.json present"

FINAL_HEAD="$(git rev-parse HEAD)"
if [[ "$FINAL_HEAD" != "$INITIAL_HEAD" ]]; then
  fail "HEAD changed during gate ($INITIAL_HEAD -> $FINAL_HEAD)"
fi
if [[ -n "$(git status --porcelain)" ]]; then
  fail "working tree became dirty during gate"
fi

if [[ $E2E_EXIT -ne 0 ]]; then
  seal_and_exit 1
fi

seal_and_exit 0
