// Builds or deploys the site for one Cloudflare environment.
// Usage: node scripts/cloudflare.mjs <build|preview|deploy> <development|staging|production>
//
// NEXT_PUBLIC_* values are inlined at build time, so each environment needs
// its own build. The values live in wrangler.json (env.<name>.vars).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const [action, environment] = process.argv.slice(2);
const config = JSON.parse(
  fs.readFileSync(path.join(root, "wrangler.json"), "utf8"),
);
const environments = Object.keys(config.env);
const actions = ["build", "preview", "deploy"];

if (!actions.includes(action) || !environments.includes(environment)) {
  console.error(
    `Usage: node scripts/cloudflare.mjs <${actions.join("|")}> <${environments.join("|")}>`,
  );
  process.exit(1);
}

if (
  action === "deploy" &&
  environment === "production" &&
  process.env.ALLOW_PRODUCTION_DEPLOY !== "true"
) {
  console.error(
    "Production deploy is locked. Set ALLOW_PRODUCTION_DEPLOY=true only after the maintainer releases it.",
  );
  process.exit(1);
}

const env = { ...process.env, ...config.env[environment].vars };

function run(args) {
  const result = spawnSync("npx", ["opennextjs-cloudflare", ...args], {
    cwd: root,
    env,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(["build"]);
if (action !== "build") run([action, "--env", environment]);
