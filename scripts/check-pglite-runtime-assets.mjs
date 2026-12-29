import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const packageDir = resolve("node_modules/@electric-sql/pglite/dist");
const outputDir = resolve(".vercel/output/functions/__server.func/_libs");

if (!existsSync(packageDir)) {
  throw new Error("PGlite package dist directory is missing");
}

const sourceAssets = readdirSync(packageDir).filter((file) =>
  /\.(data|wasm)$/.test(file),
);
if (!sourceAssets.includes("pglite.data")) {
  throw new Error("PGlite source package does not contain pglite.data");
}

const missing = sourceAssets.filter(
  (asset) => !existsSync(resolve(outputDir, asset)),
);
if (missing.length > 0) {
  throw new Error(
    `Vercel function is missing PGlite runtime assets: ${missing.join(", ")}`,
  );
}

console.log(
  `Verified ${sourceAssets.length} PGlite runtime assets in the Vercel function bundle.`,
);
