import { copyFile, mkdir } from "node:fs/promises";
await mkdir("dist", { recursive: true });
for (const file of [
  "index.html",
  "alter.css",
  "guided.js",
  "alter.js",
  "features.js",
  "board.webp",
  "ai.js",
  "character.js",
  "writing.mjs",
  "manifest.webmanifest",
  "sw.js",
  "icon.svg",
  "garden.webp",
  "classic.html",
  "identity-app.js",
  "identities.js",
]) {
  await copyFile(file, "dist/" + file);
}
