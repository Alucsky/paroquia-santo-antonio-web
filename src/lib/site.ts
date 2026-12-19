const productionHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (productionHost ? `https://${productionHost}` : "http://localhost:3000")
).replace(/\/$/, "");

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

// Production is indexed, unless the build says otherwise. While the site has
// no domain of its own and answers on workers.dev, production sets
// NEXT_PUBLIC_ALLOW_INDEXING to "false" (wrangler.json).
export function isIndexableEnvironment(
  deployEnv: string | undefined,
  allowIndexing?: string,
): boolean {
  if (allowIndexing === "false") return false;
  return deployEnv === undefined || deployEnv === "production";
}

export const IS_INDEXABLE = isIndexableEnvironment(
  process.env.NEXT_PUBLIC_DEPLOY_ENV,
  process.env.NEXT_PUBLIC_ALLOW_INDEXING,
);
