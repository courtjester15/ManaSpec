import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const worker = readFileSync(new URL("./offline-worker.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const icons = [192, 512].map(size => ({
  src: `assets/images/favicon-${size}.png`, sizes: `${size}x${size}`, type: "image/png",
}));
const manifest = {
  // Let the launch URL identify each hosted path independently.
  start_url: "./",
  scope: "./",
  name: "ManaSpec",
  short_name: "ManaSpec",
  display: "standalone",
  background_color: "#11151c",
  theme_color: "#11151c",
  icons,
};
const manifestName = "app-shell.webmanifest";

export function offlineShell() {
  return {
    name: "manaspec-offline-shell",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler: () => [{ tag: "link", attrs: { rel: "manifest", href: `./${manifestName}` } }],
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const index = bundle["index.html"];
        if (!index) this.error("The offline shell requires a generated index.html.");
        const html = String(index.source);
        const iconsAndLinks = [
          ...icons.map(icon => icon.src),
          ...Array.from(html.matchAll(/href="(?:[^"]*\/)?(assets\/images\/[^"]+)"/g), match => match[1]),
        ];
        const assets = [...new Set([
          ...Object.keys(bundle).filter(path => path.startsWith("assets/") && !path.endsWith(".map")),
          ...iconsAndLinks,
        ])].sort();
        const configuration = JSON.stringify({ assets, manifest });
        const version = createHash("sha256").update(worker).update(html).update(configuration).digest("hex").slice(0, 20);
        this.emitFile({ type: "asset", fileName: manifestName, source: JSON.stringify(manifest, null, 2) + "\n" });
        this.emitFile({
          type: "asset",
          fileName: "offline-worker.js",
          source: `const BUILD = ${JSON.stringify({ version, assets })};\n${worker}`,
        });
      },
    },
  };
}
