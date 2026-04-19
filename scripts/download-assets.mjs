import { createWriteStream, mkdirSync } from "fs";
import { pipeline } from "stream/promises";
import path from "path";

const assets = [
  {
    url: "https://horizons-cdn.hostinger.com/bb6be6b8-00d1-482c-b579-fdad9e1c30ae/7241cd372d77a91084cafad0544c6cfb.png",
    dest: "public/images/logo.png",
  },
];

async function download(url, dest) {
  mkdirSync(path.dirname(dest), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to download ${url}: ${res.status}`);
  await pipeline(res.body, createWriteStream(dest));
  console.log(`✓ ${dest}`);
}

async function main() {
  const batch = 4;
  for (let i = 0; i < assets.length; i += batch) {
    await Promise.allSettled(
      assets.slice(i, i + batch).map(({ url, dest }) =>
        download(url, dest).catch((e) => console.error(`✗ ${dest}: ${e.message}`))
      )
    );
  }
  console.log("Done.");
}

main();
