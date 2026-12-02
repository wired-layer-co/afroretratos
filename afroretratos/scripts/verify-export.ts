import { existsSync, readFileSync, readdirSync } from "node:fs";
import { listEvents } from "../lib/content/events";

const required = ["index.html", "eventos/index.html", "404.html", "robots.txt", "sitemap.xml", "CNAME", ".nojekyll", ...listEvents().map(({ slug }) => `eventos/${slug}/index.html`)];
for (const path of required) {
  if (!existsSync(`out/${path}`)) throw new Error(`Missing exported file: ${path}`);
}
for (const path of ["feed", "admin", "api"]) {
  if (existsSync(`out/${path}`)) throw new Error(`Unexpected exported route: ${path}`);
}
const html = readFileSync("out/index.html", "utf8");
if (html.includes('href="/feed')) throw new Error("Homepage still links to the removed feed");
if (readFileSync("out/CNAME", "utf8").trim() !== "afroretratos.wired.rs") throw new Error("Unexpected custom domain");
const publicEvents = new URL("../public/eventos/", import.meta.url).pathname;
if (existsSync(publicEvents)) {
  for (const slug of readdirSync(publicEvents)) {
    for (const file of readdirSync(`${publicEvents}/${slug}`)) {
      if (!existsSync(`out/eventos/${slug}/${file}`)) {
        throw new Error(`Missing exported image: /eventos/${slug}/${file}`);
      }
    }
  }
}
console.log(`Verified ${required.length} static files, event images, and removed routes.`);
