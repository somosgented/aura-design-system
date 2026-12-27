import { cp } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const server = join(root, ".next/standalone/apps/www");

for (const dir of ["public", ".next/static"]) {
  await cp(join(root, dir), join(server, dir), { recursive: true });
}

await import("../.next/standalone/apps/www/server.js");
