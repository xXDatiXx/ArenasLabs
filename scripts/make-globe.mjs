// Genera public/assets/img/globe.svg: un globo ortográfico estático para la tarjeta de Vinum Mundi.
import { geoOrthographic, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const world = JSON.parse(readFileSync(require.resolve("world-atlas/countries-110m.json"), "utf8"));
const countries = feature(world, world.objects.countries);
const size = 560, r = 270;
const proj = geoOrthographic().scale(r).translate([size / 2, size / 2]).rotate([40, -12]).clipAngle(90);
const path = geoPath(proj).digits(1);
const wine = new Set(["Argentina", "Chile", "Spain", "France", "Mexico", "Italy", "Portugal"]);
const sphere = path({ type: "Sphere" });
const grat = path(geoGraticule10());
let land = "", hi = "";
for (const f of countries.features) {
  const d = path(f);
  if (!d) continue;
  if (wine.has(f.properties.name)) hi += d; else land += d;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Globo terráqueo con los países vinícolas resaltados">
<defs><radialGradient id="s" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6f2ec"/><stop offset="1" stop-color="#c9e2d6"/></radialGradient></defs>
<path d="${sphere}" fill="url(#s)"/>
<path d="${grat}" fill="none" stroke="#0b1f17" stroke-opacity=".08" stroke-width=".8"/>
<path d="${land}" fill="#9cc8b3" stroke="#f2f7f4" stroke-width=".6"/>
<path d="${hi}" fill="#047857" stroke="#f2f7f4" stroke-width=".6"/>
<path d="${sphere}" fill="none" stroke="#0b1f17" stroke-opacity=".12"/>
</svg>`;
writeFileSync("public/assets/img/globe.svg", svg);
console.log("globe.svg", (svg.length / 1024).toFixed(1), "KiB");
