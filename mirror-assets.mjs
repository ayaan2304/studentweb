import fs from "node:fs/promises";
import path from "node:path";

const htmlPath = path.resolve("source.html");
const outHtmlPath = path.resolve("index.html");
const publicDir = path.resolve("public");

const html = await fs.readFile(htmlPath, "utf8");

const urlRegex = /https?:\/\/[^\s"'<>]+/g;
const allUrls = [...new Set(html.match(urlRegex) ?? [])];

const allowedExts = [
  ".css",
  ".js",
  ".png",
  ".jpg",
  ".jpeg",
  ".svg",
  ".webp",
  ".gif",
  ".json",
  ".mp4",
  ".ico",
];

function shouldDownload(urlString) {
  try {
    const u = new URL(urlString);
    if (u.hostname.includes("googleapis.com") || u.hostname.includes("gstatic.com")) return false;
    if (u.hostname.includes("googletagmanager.com")) return false;
    if (u.hostname.includes("webflow.io")) return false;
    const ext = path.extname(u.pathname).toLowerCase();
    return allowedExts.includes(ext);
  } catch {
    return false;
  }
}

const downloadUrls = allUrls.filter(shouldDownload);

await fs.mkdir(publicDir, { recursive: true });

let outputHtml = html;

for (const urlString of downloadUrls) {
  try {
    const u = new URL(urlString);
    const localPath = path.join("public", u.hostname, decodeURIComponent(u.pathname.replace(/^\/+/, "")));
    const absLocalPath = path.resolve(localPath);
    await fs.mkdir(path.dirname(absLocalPath), { recursive: true });

    const res = await fetch(urlString);
    if (!res.ok) {
      console.warn(`Skip ${urlString}: ${res.status}`);
      continue;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(absLocalPath, buffer);

    const localRef = `./${localPath.replaceAll("\\", "/")}`;
    outputHtml = outputHtml.split(urlString).join(localRef);
    console.log(`Downloaded: ${urlString}`);
  } catch (err) {
    console.warn(`Failed ${urlString}: ${err.message}`);
  }
}

await fs.writeFile(outHtmlPath, outputHtml, "utf8");
console.log(`Done. Downloaded ${downloadUrls.length} candidate assets.`);
