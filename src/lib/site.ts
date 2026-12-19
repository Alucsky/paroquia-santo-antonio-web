const productionHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (productionHost ? `https://${productionHost}` : "http://localhost:3000")
).replace(/\/$/, "");

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export function isIndexableEnvironment(deployEnv: string | undefined): boolean {
  return deployEnv === undefined || deployEnv === "production";
}

export const IS_INDEXABLE = isIndexableEnvironment(
  process.env.NEXT_PUBLIC_DEPLOY_ENV,
);
