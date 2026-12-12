import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const widths = [360, 768, 1280, 1728, 1920];
const outDir = 'scripts/qa-inspiration-out';
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 1100 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);

  const heading = page.locator('#inspiration-heading');
  await heading.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);

  // Re-settle after scroll (init center + fonts)
  await page.evaluate(() => {
    const scroller = document.querySelector('.sp-hi-scroller');
    const slides = [...document.querySelectorAll('.sp-hi-slide')];
    const initial = 1;
    const slide = slides[initial];
    if (scroller && slide) {
      scroller.scrollLeft = slide.offsetLeft - (scroller.clientWidth - slide.clientWidth) / 2;
    }
  });
  await page.waitForTimeout(300);

  const metrics = await page.evaluate(() => {
    const header = document.querySelector('.sp-hi-header');
    const stage = document.querySelector('.sp-hi-stage');
    const scroller = document.querySelector('.sp-hi-scroller');
    const curve = document.querySelector('.sp-hi-curve--top');
    const active = document.querySelector('.sp-hi-slide[data-active="true"]');
    const caption = active?.querySelector('.sp-hi-caption');
    const eyebrow = document.querySelector('.sp-hi-header .type-eyebrow');
    const slides = [...document.querySelectorAll('.sp-hi-slide')];

    const hr = header?.getBoundingClientRect();
    const sr = stage?.getBoundingClientRect();
    const ar = active?.getBoundingClientRect();
    const cr = curve?.getBoundingClientRect();

    const viewportCenter = window.innerWidth / 2;
    const activeMid = ar ? ar.left + ar.width / 2 : null;

    const scrollLeftBefore = scroller?.scrollLeft ?? 0;
    window.scrollBy(0, 120);
    const scrollLeftAfter = scroller?.scrollLeft ?? 0;
    window.scrollBy(0, -120);

    return {
      headerBottom: hr?.bottom ?? null,
      stageTop: sr?.top ?? null,
      headerOverlapsStage: hr && sr ? hr.bottom > sr.top + 1 : null,
      eyebrowText: eyebrow?.textContent?.trim() ?? null,
      eyebrowVisible: eyebrow
        ? getComputedStyle(eyebrow).opacity !== '0' && eyebrow.getClientRects().length > 0
        : false,
      captionOpacity: caption ? getComputedStyle(caption).opacity : null,
      captionText: caption?.textContent?.trim() ?? null,
      activeMid,
      viewportCenter,
      centerDelta: activeMid != null ? Math.abs(activeMid - viewportCenter) : null,
      curveHeight: cr?.height ?? null,
      stageHeight: sr?.height ?? null,
      curveDipRatio: cr && sr ? (cr.bottom - sr.top) / sr.height : null,
      docScrollWidth: document.documentElement.scrollWidth,
      docClientWidth: document.documentElement.clientWidth,
      scrollLeftStable: scrollLeftBefore === scrollLeftAfter,
      slideCount: slides.length,
      activeLabel: active?.getAttribute('aria-label') ?? null,
    };
  });

  const shotPath = `${outDir}/inspiration-${width}.png`;
  const box = await page.locator('.sp-hi').boundingBox();
  if (box) {
    await page.screenshot({
      path: shotPath,
      clip: {
        x: 0,
        y: Math.max(0, box.y - 20),
        width,
        height: Math.min(1100, box.height + 40),
      },
    });
  } else {
    await page.screenshot({ path: shotPath, fullPage: false });
  }

  console.log(JSON.stringify({ width, ...metrics, shotPath }, null, 2));
  await page.close();
}

await browser.close();
