import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outputDirectory = fs.existsSync(path.join(root, "out", "index.html"))
  ? path.join(root, "out")
  : root;
const basePath = "/MyJournal";
const workerPath = path.join(outputDirectory, "sw.js");

function walk(directory, relativeDirectory = "") {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relativePath = path.join(relativeDirectory, entry.name);
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return walk(absolutePath, relativePath);
    }

    return entry.isFile() ? [relativePath] : [];
  });
}

function encodePath(relativePath) {
  return relativePath
    .split(path.sep)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function getPublicUrl(relativePath) {
  if (path.basename(relativePath) === "index.html") {
    const directory = path.dirname(relativePath);
    return directory === "." ? `${basePath}/` : `${basePath}/${encodePath(directory)}/`;
  }

  return `${basePath}/${encodePath(relativePath)}`;
}

function shouldPrecache(relativePath) {
  if (relativePath.startsWith("_next/static/")) {
    return !relativePath.endsWith(".map");
  }

  if (relativePath.endsWith(".txt")) {
    return true;
  }

  if (relativePath.endsWith(".css")) {
    return true;
  }

  if (path.basename(relativePath) === "index.html") {
    return !relativePath.startsWith(`404${path.sep}`) &&
      !relativePath.startsWith(`_not-found${path.sep}`);
  }

  return (
    relativePath === "manifest.json" ||
    relativePath.startsWith(`icons${path.sep}`) ||
    /\.(?:ico|png|svg|webp|woff2?)$/i.test(relativePath)
  );
}

function addPwaMetadata(html) {
  let updated = html.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!/\brel=["']manifest["']/i.test(tag)) {
      return tag;
    }

    if (/\bhref=["'][^"']*["']/i.test(tag)) {
      return tag.replace(/\bhref=["'][^"']*["']/i, `href="${basePath}/manifest.json"`);
    }

    return tag.replace(/\/?>$/, ` href="${basePath}/manifest.json"/>`);
  });

  if (!/<link\b[^>]*\brel=["']manifest["']/i.test(updated)) {
    updated = updated.replace(
      /<\/head>/i,
      `<link rel="manifest" href="${basePath}/manifest.json"/></head>`,
    );
  }

  const headAdditions = [];
  if (!/<link\b[^>]*\brel=["']apple-touch-icon["']/i.test(updated)) {
    headAdditions.push(`<link rel="apple-touch-icon" href="${basePath}/icon-192.png"/>`);
  }
  if (!/<meta\b[^>]*\bname=["']apple-mobile-web-app-capable["']/i.test(updated)) {
    headAdditions.push('<meta name="apple-mobile-web-app-capable" content="yes"/>');
  }
  if (headAdditions.length > 0) {
    updated = updated.replace(/<\/head>/i, `${headAdditions.join("")}</head>`);
  }

  if (!updated.includes("data-pwa-register")) {
    const registration = `<script data-pwa-register>if("serviceWorker"in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("${basePath}/sw.js",{scope:"${basePath}/",updateViaCache:"none"}).catch(function(error){console.error("Service Worker registration failed:",error)})})}</script>`;
    if (!/<\/body>/i.test(updated)) {
      throw new Error("HTML page is missing a closing body tag");
    }
    updated = updated.replace(/<\/body>/i, `${registration}</body>`);
  }

  return updated;
}

function ensureWorkerFiles() {
  if (!fs.existsSync(workerPath) && outputDirectory !== root) {
    const sourceWorkerPath = path.join(root, "sw.js");
    if (fs.existsSync(sourceWorkerPath)) {
      fs.copyFileSync(sourceWorkerPath, workerPath);
    }
  }
  if (!fs.existsSync(workerPath)) {
    throw new Error(`Service worker not found: ${workerPath}`);
  }

  const worker = fs.readFileSync(workerPath, "utf8");
  const workboxModule = worker.match(/define\(\["\.\/([^"]+)"\]/)?.[1];
  if (!workboxModule) {
    throw new Error("Unable to find the Workbox import in sw.js");
  }

  const workboxFilename = `${workboxModule}.js`;
  const outputWorkboxPath = path.join(outputDirectory, workboxFilename);
  const sourceWorkboxPath = path.join(root, workboxFilename);
  if (!fs.existsSync(outputWorkboxPath) && outputDirectory !== root && fs.existsSync(sourceWorkboxPath)) {
    fs.copyFileSync(sourceWorkboxPath, outputWorkboxPath);
  }
  if (!fs.existsSync(outputWorkboxPath)) {
    throw new Error(`Workbox runtime not found: ${outputWorkboxPath}`);
  }
}

function patchWorker(entries) {
  const worker = fs.readFileSync(workerPath, "utf8");
  const start = worker.indexOf("wb.precacheAndRoute(");
  const cleanup = worker.indexOf("wb.cleanupOutdatedCaches();", start);
  if (start < 0 || cleanup < 0) {
    throw new Error("Unable to locate the precache block in sw.js");
  }

  const precache = `wb.precacheAndRoute(\n        ${JSON.stringify(entries, null, 8)},\n        { ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^date$/] }\n    );\n\n    `;
  const updated = `${worker.slice(0, start)}${precache}${worker.slice(cleanup)}`;
  fs.writeFileSync(workerPath, updated);
}

function main() {
  if (!fs.existsSync(path.join(outputDirectory, "index.html"))) {
    throw new Error(`Static export not found in ${outputDirectory}`);
  }
  const manifestPath = path.join(outputDirectory, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Web app manifest not found: ${manifestPath}`);
  }
  const manifestContents = fs.readFileSync(manifestPath, "utf8");
  const manifest = JSON.parse(manifestContents);
  manifest.start_url = `${basePath}/`;
  manifest.scope = `${basePath}/`;
  let updatedManifest = manifestContents.replace(
    /("start_url"\s*:\s*")[^"]*(")/,
    `$1${basePath}/$2`,
  );
  if (/"scope"\s*:/i.test(updatedManifest)) {
    updatedManifest = updatedManifest.replace(
      /("scope"\s*:\s*")[^"]*(")/i,
      `$1${basePath}/$2`,
    );
  } else {
    updatedManifest = updatedManifest.replace(
      /(\r?\n)([ \t]*)"icons"\s*:/,
      `$1$2"scope": "${basePath}/",$1$2"icons":`,
    );
  }
  const updatedManifestData = JSON.parse(updatedManifest);
  if (
    updatedManifestData.scope !== manifest.scope ||
    updatedManifestData.start_url !== manifest.start_url
  ) {
    throw new Error("Unable to update the web app manifest safely");
  }
  fs.writeFileSync(manifestPath, updatedManifest);

  ensureWorkerFiles();

  const files = walk(outputDirectory);
  const htmlFiles = files.filter((file) => file.endsWith(".html"));
  for (const relativePath of htmlFiles) {
    const absolutePath = path.join(outputDirectory, relativePath);
    const html = fs.readFileSync(absolutePath, "utf8");
    fs.writeFileSync(absolutePath, addPwaMetadata(html));
  }

  const entries = files
    .filter(shouldPrecache)
    .map((relativePath) => {
      const contents = fs.readFileSync(path.join(outputDirectory, relativePath));
      return {
        url: getPublicUrl(relativePath),
        revision: crypto.createHash("sha256").update(contents).digest("hex"),
      };
    })
    .sort((left, right) => left.url.localeCompare(right.url));

  const urls = new Set(entries.map(({ url }) => url));
  if (urls.size !== entries.length) {
    throw new Error("Duplicate URLs found in the generated precache list");
  }
  if (!urls.has(`${basePath}/`)) {
    throw new Error("The app start page is missing from the precache list");
  }

  patchWorker(entries);
  console.log(`PWA設定を更新しました: ${htmlFiles.length}ページ、${entries.length}件をプリキャッシュ`);
}

main();
