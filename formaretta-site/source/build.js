/* Builds the site: node build.js [address of the running Wix site]
   1. reads molds, collections and shops from the Wix tables,
   2. writes every page in four languages,
   3. opens the catalogue pages once and saves what the visitor sees into the HTML, so search engines get it without scripts. */
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { build } = require("./gen.js");
const LIVE = process.argv[2] || "https://www.formaretta.com";
const OUT = path.join(__dirname, "../site/");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json" };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const first = await ctx.newPage();
  await first.goto(LIVE + "/404.html");
  const data = await first.evaluate(async () => {
    const { queryItems } = await import("/js/wix/items.js");
    const load = async (name, limit) => (await queryItems(name, { filters: [], sort: [{ field: "order", direction: "asc" }], limit })).items;
    return { cols: await load("MoldCollections", 50), molds: await load("Molds", 100), shops: await load("Stockists", 100) };
  });
  await first.close();
  data.molds = data.molds.filter((m) => data.cols.some((c) => c.slug === m.collection));
  if (!data.molds.length) throw new Error("The Wix tables came back empty");

  for (const f of fs.readdirSync(OUT)) if (f.endsWith(".html")) fs.unlinkSync(OUT + f);
  const files = build(data);
  for (const f of files) fs.writeFileSync(OUT + f.path, f.content);
  for (const f of ["studio.js", "styles.css", "wholesale.js", "stats.js", "mark.svg", "star.svg"]) fs.copyFileSync(path.join(__dirname, f), OUT + f);

  // Google Search Console checks this file; without it the site loses its verification.
  const G = "google19c8fcd666b172f8.html";
  fs.writeFileSync(OUT + G, "google-site-verification: " + G);

  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (["image", "font", "stylesheet"].includes(route.request().resourceType())) return route.abort();
    const f = OUT + u.pathname.slice(1).replace(/^$/, "index.html");
    if (u.origin === new URL(LIVE).origin && fs.existsSync(f)) return route.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] });
    return route.continue();
  });
  const todo = files.filter((f) => f.list && /data-(latest|collections|booklet|gallery|mold-page)\b/.test(f.content));
  const worker = async () => {
    const p = await ctx.newPage();
    for (let f; (f = todo.shift());) {
      await p.goto(LIVE + "/" + f.path, { waitUntil: "load" });
      await p.waitForSelector(".fly.front, .tile, .leaf, .grid .card, .detail", { timeout: 30000 });
      await p.waitForLoadState("networkidle");
      const main = await p.evaluate(() => {
        const form = document.getElementById("form");
        if (form) form.innerHTML = "";
        return document.getElementById("main").outerHTML;
      });
      const note = (f.content.match(/<div id="form"[^>]*>([^]*?)<\/div>/) || [])[1] || "";
      if (/class="note">[^<]*<\/p><\/main>/.test(main)) throw new Error("Empty page: " + f.path);
      const html = main.replace(/(<div id="form"[^>]*>)<\/div>/, (m, a) => a + note + "</div>");
      f.content = f.content.replace(/<main id="main">[^]*<\/main>/, () => html).replace('id="i18n">{', 'id="i18n">{"built":true,');
      fs.writeFileSync(OUT + f.path, f.content);
    }
    await p.close();
  };
  await Promise.all([1, 2, 3, 4].map(worker));
  await browser.close();
  console.log(files.length, "files,", data.molds.length, "molds,", data.cols.length, "collections");
})().catch((e) => { console.error(e); process.exit(1); });
