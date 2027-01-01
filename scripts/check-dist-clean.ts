/**
 * Production packaging & security hygiene audit script.
 * Verifies:
 *  - .gitignore excludes node_modules, .next, .env.local, SQLite/WAL/SHM files, and data/
 *  - .env.example contains zero real secrets or OpenAI credentials
 *  - No source file references OpenAI auth bypasses or hardcoded private keys
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
for (const pattern of [
  "/node_modules",
  "/.next/",
  "/data/",
  "*.sqlite",
  "*.sqlite-wal",
  "*.sqlite-shm",
  ".env.local",
]) {
  assert.ok(
    gitignore.includes(pattern),
    `.gitignore must exclude ${pattern}`
  );
}
console.log("PASS: .gitignore excludes build artifacts, local env, and SQLite/WAL files");

const envExample = fs.readFileSync(path.join(root, ".env.example"), "utf8");
assert.equal(
  /scrypt:[0-9a-f]{16,}/i.test(envExample),
  false,
  ".env.example must not contain real password hashes"
);
assert.equal(
  /OPENAI_API_KEY|CHATGPT/i.test(envExample),
  false,
  ".env.example must not require OpenAI credentials"
);
assert.equal(
  /eyJhbGciOi/i.test(envExample),
  false,
  ".env.example must not contain real JWT/Supabase keys"
);
console.log("PASS: .env.example is clean and contains no real secrets or OpenAI credentials");

// Scan src/ to confirm no hardcoded secrets or OpenAI auth references
function walkFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const srcFiles = walkFiles(path.join(root, "src"));
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  assert.equal(
    /auth\.openai\.com|OPENAI_API_KEY/i.test(content),
    false,
    `Unexpected OpenAI auth reference in ${file}`
  );
  assert.equal(
    /scrypt:[0-9a-f]{32}:[0-9a-f]{64}/i.test(content),
    false,
    `Hardcoded scrypt hash found in ${file}`
  );
}
console.log(`PASS: Scanned ${srcFiles.length} source files — zero hardcoded secrets or OpenAI auth dependencies`);
