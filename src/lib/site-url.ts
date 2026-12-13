// The public address of the site, used for the sitemap, robots file and the
// link preview card. NEXT_PUBLIC_SITE_URL overrides it (for a custom domain).
const productionUrl = "https://moucham.vercel.app";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL ? productionUrl : "http://localhost:3000");
