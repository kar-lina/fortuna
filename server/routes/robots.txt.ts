export default defineEventHandler((event) => {
  const { public: publicConfig } = useRuntimeConfig();
  const siteUrl = publicConfig.siteUrl.replace(/\/$/, "");

  setHeader(event, "content-type", "text/plain; charset=utf-8");
  setHeader(event, "cache-control", "public, max-age=3600");

  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
});
