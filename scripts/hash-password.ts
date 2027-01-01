import crypto from "node:crypto";

const password = process.argv[2];

if (!password || password.length < 10) {
  console.error("Usage: npm run admin:hash -- \"YourStrongPassword123!\"");
  console.error("Password must be at least 10 characters long.");
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const derivedKey = crypto.scryptSync(password, salt, 64).toString("hex");
const hash = `scrypt:${salt}:${derivedKey}`;

console.log("\nAdd this to your .env.local file:\n");
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log("");
