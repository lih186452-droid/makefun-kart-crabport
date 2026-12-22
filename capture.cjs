const path = require("node:path");
const fs = require("node:fs/promises");
const shots = require("./shots.json");
const tools = path.resolve(__dirname, "../../tools");
const { chromium } = require(require.resolve("playwright", { paths: [tools] }));

async function capture() {
  const output = path.join(__dirname, "screenshots");
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({
    args: ["--single-process", "--no-zygote", "--disable-gpu"]
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const errors = [];
    page.on("pageerror", error => {
      console.error(error);
      errors.push(error);
    });
    await page.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.origin !== "http://localhost:8080") return route.abort();
      const file = path.join(__dirname, "game", url.pathname === "/" ? "index.html" : url.pathname);
      await route.fulfill({ path: file });
    });
    await page.context().setOffline(true);
    for (const [shot, filename] of Object.entries(shots)) {
      await page.goto("http://localhost:8080/?shot=" + shot);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      if (errors.length) throw errors[0];
      let image;
      for (let quality = 95; quality >= 5; quality -= 5) {
        image = await page.screenshot({ type: "jpeg", quality });
        if (image.length < 256 * 1024) break;
      }
      if (errors.length) throw errors[0];
      if (image.length >= 256 * 1024) throw new Error(filename + " too large");
      await fs.writeFile(path.join(output, filename), image);
      console.log(filename, image.length, "bytes");
    }
  } finally {
    await browser.close();
  }
}

capture().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
