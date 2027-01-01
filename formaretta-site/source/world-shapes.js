// Draws world.json, the country shapes for the map of shops. Run only to redraw it.
// Needs: npm i world-atlas topojson-client topojson-simplify d3-geo
const fs = require("fs"), t = require("topojson-client"), s = require("topojson-simplify"), g = require("d3-geo");
const CODES = "UA804 US840 CA124 GB826 IE372 FR250 DE276 IT380 ES724 PT620 NL528 BE056 LU442 CH756 AT040 PL616 CZ203 SK703 HU348 RO642 BG100 GR300 HR191 SI705 RS688 LT440 LV428 EE233 FI246 SE752 NO578 DK208 IS352 MD498 GE268 TR792 IL376 AE784 JP392 KR410 AU036 NZ554 MX484 BR076 ZA710 AR032 CL152 IN356 SG702 CY196 MT470";
const code = Object.fromEntries(CODES.split(" ").map((c) => [c.slice(2), c.slice(0, 2)]));
const raw = s.presimplify(require("world-atlas/countries-50m.json"));
const w = s.simplify(raw, s.quantile(raw, 0.3));
const all = w.objects.countries.geometries.filter((c) => c.id !== "010");
const polygons = (c) => (c.type === "Polygon" ? [c.arcs] : c.arcs || []);
// The source draws Crimea outside Ukraine. Move it back and join it to the mainland.
const ua = all.find((c) => c.id === "804"), ru = all.find((c) => c.id === "643");
const crimea = polygons(ru).filter((arcs) => { const [x, y] = g.geoCentroid(t.feature(w, { type: "Polygon", arcs })); return x > 32 && x < 37 && y > 44 && y < 46.5; });
if (crimea.length !== 1 && !g.geoContains(t.feature(w, ua), [34.1, 45.2])) throw new Error("Crimea not found: " + crimea.length);
ru.type = "MultiPolygon"; ru.arcs = polygons(ru).filter((a) => !crimea.includes(a));
Object.assign(ua, t.mergeArcs(w, [{ type: "MultiPolygon", arcs: [...polygons(ua), ...crimea] }]));
if (!g.geoContains(t.feature(w, ua), [34.1, 45.2])) throw new Error("Crimea is not in Ukraine");
// The empty Pacific on both sides is cut off.
const W = 1000, P = g.geoNaturalEarth1().rotate([-11, 0]).fitWidth(1150, { type: "Sphere" }), tx = P.translate()[0] - 90;
P.translate([tx, 0]);
const top = P([11, 80])[1], H = Math.round(P([11, -56])[1] - top);
P.translate([tx, -top]);
const draw = g.geoPath(P).digits(1);
const shapes = {}; let rest = "";
for (const c of all) {
  const f = t.feature(w, c);
  const parts = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).map((coordinates) => ({ type: "Polygon", coordinates })).filter((p) => draw.area(p) > 1.2);
  const d = parts.map((p) => draw(p)).join("");
  if (code[c.id]) shapes[code[c.id]] = (shapes[code[c.id]] || "") + d; else rest += d;
}
fs.writeFileSync(__dirname + "/world.json", JSON.stringify({ w: W, h: H, k: P.scale(), x: tx, y: -top, turn: 11, shapes, rest }));
console.log(H, "Crimea parts moved:", crimea.length, "UA length", shapes.UA.length, "test", P([31.4, 49.2]));
