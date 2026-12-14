/**
 * Avisa a Bing (y por tanto a Copilot y otros) que el sitio cambió.
 *
 *   npm run indexnow
 *
 * Córrelo DESPUÉS de publicar. Lee el sitemap en vivo y envía sus URLs.
 * La clave es pública por diseño: prueba que el dominio es tuyo porque el
 * archivo public/<clave>.txt se sirve desde él. Si la cambias, renombra ambos.
 */
const KEY = "306f869452bc90e4d38bf40d9181948f";
const SITE = (process.argv[2] || "https://www.sicamet.mx").replace(/\/$/, "");

(async () => {
  const keyUrl = `${SITE}/${KEY}.txt`;
  const k = await fetch(keyUrl);
  if (!k.ok || (await k.text()).trim() !== KEY) {
    throw new Error(`No encuentro la clave en ${keyUrl}. ¿Ya publicaste esta versión?`);
  }
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const host = new URL(SITE).host;
  const ajenas = urlList.filter((u) => new URL(u).host !== host);
  if (!urlList.length || ajenas.length) {
    throw new Error(`El sitemap no apunta a ${host}. Revisa NEXT_PUBLIC_SITE_URL en el hosting.`);
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: keyUrl, urlList }),
  });
  console.log(`${urlList.length} direcciones enviadas. Respuesta: ${res.status} ${res.statusText}`);
  if (!res.ok) process.exitCode = 1;
})().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
