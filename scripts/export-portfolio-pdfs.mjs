import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const ROOT = process.cwd();
const PROJECTS_FILE = path.join(ROOT, "src", "data", "projects.ts");
const OUTPUT_DIR = path.join(ROOT, "exported-pdfs");
const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;

function discoverProjects() {
  const source = fs.readFileSync(PROJECTS_FILE, "utf8");
  const projects = [];
  const entryRegex = /\{\s*slug:\s*["']([^"']+)["'][\s\S]*?title:\s*["']([^"']+)["']/g;
  let match;
  while ((match = entryRegex.exec(source)) !== null) {
    projects.push({ slug: match[1], title: match[2] });
  }
  if (projects.length === 0) {
    throw new Error(`No portfolio projects found in ${PROJECTS_FILE}`);
  }
  return projects;
}

function sanitizeFilename(name) {
  return name.replace(/[<>:"/\\|?*]/g, "-").trim();
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for Vite preview server at ${url}`);
}

function startPreviewServer() {
  const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";
  const child = spawn(npxBin, ["vite", "preview", "--port", String(PORT), "--strictPort"], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
  });

  child.stderr.on("data", (chunk) => {
    const text = chunk.toString();
    if (text.toLowerCase().includes("error")) {
      process.stderr.write(text);
    }
  });

  return child;
}

const PRINT_CSS = `
  @page {
    size: A4;
  }

  html, body {
    background: #ffffff !important;
    color: #374151 !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  /* Hide site chrome and interactive controls */
  .site-header,
  .site-footer,
  .back,
  .next,
  .carousel-btn,
  .carousel-controls,
  .carousel-footer {
    display: none !important;
  }

  main#main,
  .wrap.page.project {
    max-width: 100% !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    background: #ffffff !important;
  }

  h1, h2, h3, .section-title {
    color: #111827 !important;
    break-after: avoid !important;
    page-break-after: avoid !important;
  }

  p, li, dd, dt {
    color: #374151 !important;
  }

  .lede {
    color: #4b5563 !important;
  }

  .meta {
    background: #f9fafb !important;
    border: 1px solid #e5e7eb !important;
    border-radius: 8px !important;
    padding: 12pt !important;
    break-inside: avoid !important;
  }

  .meta > div {
    break-inside: avoid !important;
  }

  .meta dt {
    color: #6b7280 !important;
  }

  .meta dd {
    color: #111827 !important;
  }

  .btn {
    background: #f3f4f6 !important;
    color: #111827 !important;
    border: 1px solid #d1d5db !important;
  }

  .tags {
    break-inside: avoid !important;
  }

  .tags li {
    background: #f3f4f6 !important;
    color: #1f2937 !important;
    border: 1px solid #d1d5db !important;
  }

  .block {
    break-inside: auto !important;
  }

  .block > div,
  .shot-single,
  figure {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }

  /* Expand carousels into a clean responsive grid with all captions visible */
  .carousel {
    margin: 12pt 0 !important;
    break-inside: auto !important;
  }

  .carousel-viewport {
    overflow: visible !important;
  }

  .carousel-track {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 12pt !important;
    transform: none !important;
    transition: none !important;
  }

  .carousel-slide {
    width: auto !important;
    min-width: 0 !important;
    flex: none !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 4pt !important;
  }

  .slot,
  .slot img {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    max-width: 100% !important;
    border-radius: 6px !important;
  }

  .slot.ph {
    background: #f9fafb !important;
    border: 1px dashed #d1d5db !important;
    color: #6b7280 !important;
  }

  .shot-caption {
    color: #4b5563 !important;
    font-size: 9pt !important;
    line-height: 1.4 !important;
    margin-top: 4pt !important;
  }
`;

async function main() {
  const projects = discoverProjects();
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log(`Discovered ${projects.length} portfolio projects:`);
  for (const p of projects) {
    console.log(`  - ${p.title} (#/portfolio/${p.slug})`);
  }

  const server = startPreviewServer();
  let browser;

  try {
    await waitForServer(BASE_URL);
    try {
      browser = await chromium.launch({ headless: true });
    } catch {
      browser = await chromium.launch({ headless: true, channel: "chrome" });
    }
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 2,
    });

    for (const project of projects) {
      const page = await context.newPage();
      const url = `${BASE_URL}/#/portfolio/${project.slug}`;
      console.log(`Exporting ${project.title}...`);

      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      // Ensure lazy images load and expand carousel captions for every slide
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        for (const img of imgs) {
          if (img.loading === "lazy") img.loading = "eager";
        }
        await Promise.all(
          imgs.map((img) => {
            if (img.complete) return Promise.resolve();
            return new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            });
          })
        );

        const carousels = document.querySelectorAll(".carousel");
        for (const carousel of carousels) {
          const track = carousel.querySelector(".carousel-track");
          if (track) track.style.transform = "none";

          const slides = carousel.querySelectorAll(".carousel-slide");
          for (const slide of slides) {
            if (!slide.querySelector(".shot-caption")) {
              const img = slide.querySelector("img");
              const phSpan = slide.querySelector(".slot.ph span");
              const captionText = img?.alt || phSpan?.textContent || "";
              if (captionText) {
                const cap = document.createElement("figcaption");
                cap.className = "shot-caption";
                cap.textContent = captionText;
                slide.appendChild(cap);
              }
            }
          }
        }
      });

      await page.addStyleTag({ content: PRINT_CSS });
      await page.emulateMedia({ media: "print" });

      const filename = `Portfolio - ${sanitizeFilename(project.title)}.pdf`;
      const outputPath = path.join(OUTPUT_DIR, filename);

      await page.pdf({
        path: outputPath,
        format: "A4",
        printBackground: true,
        preferCSSPageSize: false,
        margin: {
          top: "16mm",
          bottom: "16mm",
          left: "14mm",
          right: "14mm",
        },
      });

      await page.close();
      console.log(`  Saved: ${path.relative(ROOT, outputPath)}`);
    }
  } finally {
    if (browser) await browser.close();
    server.kill("SIGTERM");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
