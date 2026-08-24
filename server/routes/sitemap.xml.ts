export default defineEventHandler((event) => {
  const { public: publicConfig } = useRuntimeConfig();
  const siteUrl = publicConfig.siteUrl.replace(/\/$/, "");

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  setHeader(event, "cache-control", "public, max-age=3600");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
  </url>
</urlset>`;
});
