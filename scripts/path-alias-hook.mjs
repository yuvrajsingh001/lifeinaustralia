import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function resolveAlias(specifier) {
  if (!specifier.startsWith("@/")) return undefined;
  const base = path.join(root, specifier.slice(2));
  const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.mjs`, `${base}.js`, `${base}.cjs`];
  return candidates.find((file) => fs.existsSync(file) && fs.statSync(file).isFile());
}

export async function resolve(specifier, context, nextResolve) {
  const hit = resolveAlias(specifier);
  if (!hit) return nextResolve(specifier, context);
  return nextResolve(pathToFileURL(hit).href, context);
}
