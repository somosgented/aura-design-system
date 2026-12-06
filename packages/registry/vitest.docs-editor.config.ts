import { defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

const registryImporter = path.resolve(__dirname, "test/editor-raw-link-open.test.tsx");

function resolveBareImportsFromRegistry(): Plugin {
  return {
    name: "resolve-bare-imports-from-registry",
    enforce: "pre",
    async resolveId(source, importer, options) {
      if (!importer || importer.includes("\0")) return null;
      if (source.startsWith(".") || source.startsWith("/") || source.startsWith("\0") || source.startsWith("@/")) {
        return null;
      }
      if (!importer.includes(`${path.sep}apps${path.sep}www${path.sep}`)) return null;
      return this.resolve(source, registryImporter, { ...options, skipSelf: true });
    },
  };
}

export default defineConfig({
  plugins: [resolveBareImportsFromRegistry(), react()],
  test: {
    environment: "jsdom",
    globals: true,
    alias: {
      "@": path.resolve(__dirname, "../../apps/www"),
    },
    setupFiles: "./vitest.setup.ts",
    include: ["test/editor-raw-link-open.test.tsx"],
  },
});
