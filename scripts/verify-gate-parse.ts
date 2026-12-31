#!/usr/bin/env node

import { createHash } from "node:crypto";
import {
  createReadStream,
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, relative, resolve } from "node:path";
import { pipeline } from "node:stream/promises";
import Ajv from "ajv";

type GuardStatus = {
  status: "PASS" | "FAIL";
  detail?: string;
  [key: string]: unknown;
};

type VerdictInput = {
  initialHead: string;
  finalHead: string;
  baseRef: string;
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  guards: Record<string, GuardStatus>;
  build: { exitCode: number; durationMs: number };
  e2e: {
    reportPath: string;
    exitCode: number;
    durationMs: number;
  };
  allowFlags: {
    allowE2eDeletions: boolean;
    allowSensitiveEdits: boolean;
  };
  evidenceDir: string;
};

type SuiteNode = {
  suites?: SuiteNode[];
  specs?: Array<{
    ok?: boolean;
    tests?: Array<{
      status?: string;
      results?: Array<{ status?: string }>;
    }>;
  }>;
};

type PlaywrightReport = {
  suites?: SuiteNode[];
  errors?: unknown[];
  stats?: {
    startTime?: string;
    duration?: number;
    expected?: number;
    unexpected?: number;
    flaky?: number;
    skipped?: number;
  };
};

const verdictSchema = {
  type: "object",
  required: [
    "verdict",
    "initialHead",
    "finalHead",
    "baseRef",
    "startedAt",
    "finishedAt",
    "durationMs",
    "guards",
    "build",
    "e2e",
    "artifacts",
  ],
  additionalProperties: true,
  properties: {
    verdict: { type: "string", enum: ["PASS", "FAIL"] },
    initialHead: { type: "string", minLength: 7 },
    finalHead: { type: "string", minLength: 7 },
    baseRef: { type: "string", minLength: 1 },
    startedAt: { type: "string", minLength: 1 },
    finishedAt: { type: "string", minLength: 1 },
    durationMs: { type: "integer", minimum: 0 },
    guards: { type: "object" },
    build: {
      type: "object",
      required: ["exitCode", "durationMs"],
      properties: {
        exitCode: { type: "integer" },
        durationMs: { type: "integer", minimum: 0 },
      },
    },
    e2e: {
      type: "object",
      required: [
        "executed",
        "passed",
        "failed",
        "skipped",
        "flaky",
        "durationMs",
        "exitCode",
      ],
      properties: {
        executed: { type: "integer", minimum: 0 },
        passed: { type: "integer", minimum: 0 },
        failed: { type: "integer", minimum: 0 },
        skipped: { type: "integer", minimum: 0 },
        flaky: { type: "integer", minimum: 0 },
        durationMs: { type: "integer", minimum: 0 },
        exitCode: { type: "integer" },
      },
    },
    artifacts: { type: "array", items: { type: "string" } },
    allowFlags: { type: "object" },
  },
} as const;

const reportSchema = {
  type: "object",
  required: ["stats"],
  additionalProperties: true,
  properties: {
    stats: {
      type: "object",
      required: ["expected", "unexpected", "flaky", "skipped"],
      additionalProperties: true,
      properties: {
        expected: { type: "integer", minimum: 0 },
        unexpected: { type: "integer", minimum: 0 },
        flaky: { type: "integer", minimum: 0 },
        skipped: { type: "integer", minimum: 0 },
        duration: { type: "number" },
      },
    },
    suites: { type: "array" },
    errors: { type: "array" },
  },
} as const;

function usage(): never {
  process.stderr.write(
    "usage: tsx scripts/verify-gate-parse.ts --input <verdict-input.json>\n       tsx scripts/verify-gate-parse.ts --seal <evidence-dir>\n",
  );
  process.exit(2);
}

function readArg(flag: string): string | null {
  const index = process.argv.indexOf(flag);
  if (index === -1) return null;
  return process.argv[index + 1] ?? null;
}

function failClosed(message: string): never {
  process.stderr.write(`verify-gate-parse: ${message}\n`);
  process.exit(1);
}

function loadJson(path: string): unknown {
  if (!existsSync(path)) failClosed(`missing file: ${path}`);
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    failClosed(`invalid JSON: ${path}`);
  }
}

function walkSuites(node: SuiteNode, counts: Record<string, number>) {
  for (const suite of node.suites ?? []) walkSuites(suite, counts);
  for (const spec of node.specs ?? []) {
    for (const test of spec.tests ?? []) {
      const status = test.status ?? test.results?.[0]?.status ?? "unknown";
      counts[status] = (counts[status] ?? 0) + 1;
      counts.seen += 1;
    }
  }
}

function parseReport(reportPath: string) {
  const raw = loadJson(reportPath);
  const ajv = new Ajv({ allErrors: true, strict: false });
  const validate = ajv.compile(reportSchema);
  if (!validate(raw)) {
    failClosed(
      `playwright report schema invalid: ${ajv.errorsText(validate.errors)}`,
    );
  }

  const report = raw as PlaywrightReport;
  const stats = report.stats!;
  const expected = stats.expected ?? 0;
  const unexpected = stats.unexpected ?? 0;
  const flaky = stats.flaky ?? 0;
  const skipped = stats.skipped ?? 0;
  const executed = expected + unexpected + flaky;

  const walked = { seen: 0 } as Record<string, number>;
  for (const suite of report.suites ?? []) walkSuites(suite, walked);
  if ((report.suites?.length ?? 0) > 0 && walked.seen === 0) {
    failClosed("playwright report contained suites but zero executable tests");
  }

  return {
    executed,
    passed: expected,
    failed: unexpected,
    skipped,
    flaky,
    reportDurationMs: Math.round(stats.duration ?? 0),
  };
}

async function sha256File(path: string): Promise<string> {
  const hash = createHash("sha256");
  await pipeline(createReadStream(path), hash);
  return hash.digest("hex");
}

function listFiles(dir: string): string[] {
  const out: string[] = [];
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop()!;
    for (const entry of readdirSync(current)) {
      const full = join(current, entry);
      const st = statSync(full);
      if (st.isDirectory()) stack.push(full);
      else out.push(full);
    }
  }
  return out.sort();
}

async function sealEvidence(evidenceDir: string) {
  const verdictPath = join(evidenceDir, "verdict.json");
  if (!existsSync(verdictPath)) failClosed(`missing verdict.json in ${evidenceDir}`);

  const verdict = loadJson(verdictPath) as {
    artifacts?: string[];
    [key: string]: unknown;
  };

  const files = listFiles(evidenceDir).filter(
    (path) => relative(evidenceDir, path) !== "SHA256SUMS",
  );
  verdict.artifacts = [
    ...files.map((file) => relative(evidenceDir, file)),
    "SHA256SUMS",
  ].sort();
  writeFileSync(verdictPath, `${JSON.stringify(verdict, null, 2)}\n`);

  const sums: string[] = [];
  for (const file of listFiles(evidenceDir).filter(
    (path) => relative(evidenceDir, path) !== "SHA256SUMS",
  )) {
    const digest = await sha256File(file);
    sums.push(`${digest}  ${relative(evidenceDir, file)}`);
  }
  writeFileSync(join(evidenceDir, "SHA256SUMS"), `${sums.join("\n")}\n`);
}

async function writeVerdict(input: VerdictInput) {
  const evidenceDir = resolve(input.evidenceDir);
  const reportPath = resolve(input.e2e.reportPath);
  const metrics = parseReport(reportPath);

  const reasons: string[] = [];
  if (input.build.exitCode !== 0) {
    reasons.push(`build exit ${input.build.exitCode}`);
  }
  if (input.e2e.exitCode !== 0) {
    reasons.push(`e2e exit ${input.e2e.exitCode}`);
  }
  if (metrics.executed <= 0) reasons.push("executed === 0");
  if (metrics.failed !== 0) reasons.push(`failed === ${metrics.failed}`);
  if (metrics.skipped !== 0) reasons.push(`skipped === ${metrics.skipped}`);
  if (metrics.flaky !== 0) reasons.push(`flaky === ${metrics.flaky}`);
  if (input.initialHead !== input.finalHead) {
    reasons.push("FINAL_HEAD !== INITIAL_HEAD");
  }

  for (const [name, guard] of Object.entries(input.guards ?? {})) {
    if (!guard || guard.status !== "PASS") {
      reasons.push(`guard:${name}`);
    }
  }

  const verdict = reasons.length === 0 ? "PASS" : "FAIL";
  const payload = {
    verdict,
    initialHead: input.initialHead,
    finalHead: input.finalHead,
    baseRef: input.baseRef,
    startedAt: input.startedAt,
    finishedAt: input.finishedAt,
    durationMs: input.durationMs,
    guards: input.guards,
    build: input.build,
    e2e: {
      executed: metrics.executed,
      passed: metrics.passed,
      failed: metrics.failed,
      skipped: metrics.skipped,
      flaky: metrics.flaky,
      durationMs: input.e2e.durationMs || metrics.reportDurationMs,
      exitCode: input.e2e.exitCode,
      reportPath: relative(evidenceDir, reportPath) || "playwright-report.json",
    },
    allowFlags: input.allowFlags,
    failReasons: reasons,
    artifacts: [] as string[],
  };

  writeFileSync(
    join(evidenceDir, "verdict.json"),
    `${JSON.stringify(payload, null, 2)}\n`,
  );

  const ajv = new Ajv({ allErrors: true, strict: false });
  const validateVerdict = ajv.compile(verdictSchema);
  if (!validateVerdict(payload)) {
    failClosed(
      `verdict.json schema invalid: ${ajv.errorsText(validateVerdict.errors)}`,
    );
  }

  process.stdout.write(
    `${JSON.stringify({ verdict, e2e: payload.e2e, failReasons: reasons })}\n`,
  );
  if (verdict !== "PASS") process.exit(1);
}

async function main() {
  const sealDir = readArg("--seal");
  if (sealDir) {
    await sealEvidence(resolve(sealDir));
    return;
  }

  const inputPath = readArg("--input");
  if (!inputPath) usage();
  const input = loadJson(inputPath) as VerdictInput;
  if (!input.evidenceDir || !input.e2e?.reportPath) {
    failClosed("verdict input missing evidenceDir or e2e.reportPath");
  }
  await writeVerdict(input);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  failClosed(message);
});
