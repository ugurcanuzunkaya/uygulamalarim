import { watch } from "fs";
import { join } from "path";

const PORT = 3000;

// 1. Initial Build
async function build() {
  console.log("Building...");
  try {
    const result = await Bun.build({
      entrypoints: ["./src/main.ts"],
      outdir: "./dist",
      minify: false,
    });
    if (!result.success) {
      console.error("Build failed", result.logs);
    } else {
      console.log("Build successful");
    }
  } catch (e) {
    console.error("Build error", e);
  }
}

await build();

// 2. Watch for changes in src
watch(join(import.meta.dir, "src"), { recursive: true }, async (event, filename) => {
  if (filename) {
    console.log(`File changed: ${filename}. Rebuilding...`);
    await build();
  }
});

// 3. Serve files
console.log(`Server running at http://localhost:${PORT}`);

Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname;

    if (path === "/") path = "/index.html";

    const file = Bun.file(join(import.meta.dir, path));
    if (await file.exists()) {
      return new Response(file);
    }

    return new Response("Not Found", { status: 404 });
  },
});
