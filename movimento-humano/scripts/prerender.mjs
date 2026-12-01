// Injeta o HTML renderizado no servidor em dist/index.html (site estático, legível sem JavaScript).
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const arquivo = resolve("dist/index.html");
const html = readFileSync(arquivo, "utf8").replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
writeFileSync(arquivo, html);
rmSync("dist-ssr", { recursive: true, force: true });
console.log("prerender ok:", (html.length / 1024).toFixed(1), "KB");
