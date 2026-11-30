import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ALL_IMAGE_DIR = path.join(ROOT, 'All Image');
const THUMBS_DIR = path.join(ROOT, 'public', 'mosaic-thumbs');
const FULL_DIR = path.join(ROOT, 'public', 'mosaic-full');
const OUT_JSON = path.join(ROOT, 'src', 'data', 'mosaicData.json');

// 38 x 18 = 684 tiles for crisp mosaic + 60fps fast scrolling
const COLS = 38;
const ROWS = 18;
const OVERLAY_W = 1140;
const OVERLAY_H = 540;
const THUMB_SIZE = 140;
const FULL_MAX = 1200;
const VALID_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic']);

function seededShuffle(arr, seed) {
  const copy = [...arr];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function processImages() {
  await fs.mkdir(THUMBS_DIR, { recursive: true });
  await fs.mkdir(FULL_DIR, { recursive: true });

  const entries = await fs.readdir(ALL_IMAGE_DIR, { withFileTypes: true });
  const imageFiles = entries
    .filter((e) => e.isFile() && VALID_EXTS.has(path.extname(e.name).toLowerCase()))
    .map((e) => e.name)
    .sort();

  const items = [];
  let index = 0;

  for (const file of imageFiles) {
    const srcPath = path.join(ALL_IMAGE_DIR, file);
    const thumbName = `t_${String(index).padStart(3, '0')}.webp`;
    const fullName = `f_${String(index).padStart(3, '0')}.webp`;
    const thumbPath = path.join(THUMBS_DIR, thumbName);
    const fullPath = path.join(FULL_DIR, fullName);

    try {
      await sharp(srcPath)
        .rotate()
        .resize(THUMB_SIZE, THUMB_SIZE, { fit: 'cover', position: 'attention' })
        .webp({ quality: 80 })
        .toFile(thumbPath);

      await sharp(srcPath)
        .rotate()
        .resize(FULL_MAX, FULL_MAX, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 84 })
        .toFile(fullPath);

      items.push({
        id: index,
        thumb: `/mosaic-thumbs/${thumbName}`,
        full: `/mosaic-full/${fullName}`,
        name: file,
      });
      index++;
    } catch {
      // Skip unsupported files (e.g. certain HEIC variants)
    }
  }

  return items;
}

async function generateAlignedOverlay(srcPath, outPath) {
  const trimmed = await sharp(srcPath)
    .trim({ background: '#ffffff', threshold: 18 })
    .toBuffer();

  // Match the 28:11 widescreen aspect ratio (1120 x 440) and flood-fill outer white background to transparent
  const { data, info } = await sharp(trimmed)
    .resize(OVERLAY_W, OVERLAY_H, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 1 },
      position: 'center',
    })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const visited = new Uint8Array(w * h);
  const queue = [];

  const isOuterWhite = (idx) => {
    const p = idx * 4;
    return data[p] > 235 && data[p + 1] > 235 && data[p + 2] > 235;
  };

  // Seed flood-fill from all 4 edges so inner highlights (like nose bridge & collar) are untouched
  for (let x = 0; x < w; x++) {
    queue.push(x, (h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    queue.push(y * w, y * w + (w - 1));
  }

  let head = 0;
  while (head < queue.length) {
    const idx = queue[head++];
    if (visited[idx]) continue;
    visited[idx] = 1;
    if (!isOuterWhite(idx)) continue;

    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0 && !visited[idx - 1]) queue.push(idx - 1);
    if (x < w - 1 && !visited[idx + 1]) queue.push(idx + 1);
    if (y > 0 && !visited[idx - w]) queue.push(idx - w);
    if (y < h - 1 && !visited[idx + w]) queue.push(idx + w);
  }

  await sharp(data, {
    raw: { width: w, height: h, channels: 4 },
  })
    .webp({ quality: 92, alphaQuality: 98 })
    .toFile(outPath);
}

async function processVideos() {
  const VIDEO_EXTS = new Set(['.mp4', '.mov']);
  const entries = await fs.readdir(ALL_IMAGE_DIR, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && VIDEO_EXTS.has(path.extname(e.name).toLowerCase()))
    .map((e) => e.name)
    .sort()
    .map((name, idx) => ({
      id: idx,
      name,
      src: `/all-media/${encodeURIComponent(name)}`,
    }));
}

function buildUniqueGrid(count, seed) {
  const totalCells = COLS * ROWS;
  const ids = Array.from({ length: count }, (_, i) => i);
  const shuffled = seededShuffle(ids, seed);

  // Fill any remaining cells (e.g. 308 - 298 = 10) from the opposite end
  const grid = [];
  for (let i = 0; i < totalCells; i++) {
    grid.push(shuffled[i % shuffled.length]);
  }
  return grid;
}

async function sampleTrueMosaic(srcPath, items, thumbStats) {
  const trimmed = await sharp(srcPath)
    .trim({ background: '#ffffff', threshold: 18 })
    .toBuffer();

  const { data } = await sharp(trimmed)
    .resize(COLS, ROWS, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 1 },
      position: 'center',
    })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const cells = [];
  const lastUsed = new Map();

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const idx = (y * COLS + x) * 3;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const isBg = r > 242 && g > 242 && b > 242;

      if (isBg) {
        const bgId = (y * 17 + x * 31) % items.length;
        cells.push({ t: bgId, bg: 1, br: 1.45 });
        continue;
      }

      let best = thumbStats[0];
      let bestScore = Infinity;
      for (const th of thumbStats) {
        const prev = lastUsed.get(th.id);
        let penalty = 0;
        if (prev) {
          const dist = Math.abs(prev.x - x) + Math.abs(prev.y - y);
          if (dist < 4) penalty = (4 - dist) * 2600;
        }
        const dr = th.r - r;
        const dg = th.g - g;
        const db = th.b - b;
        const score = dr * dr + dg * dg + db * db + penalty;
        if (score < bestScore) {
          bestScore = score;
          best = th;
        }
      }

      lastUsed.set(best.id, { x, y });
      const ratio = lum / Math.max(best.lum, 26);
      const br = Math.max(0.32, Math.min(1.65, Number(ratio.toFixed(2))));
      cells.push({ t: best.id, bg: 0, br });
    }
  }

  return cells;
}

async function computeExistingThumbStats(items) {
  const stats = [];
  for (const it of items) {
    const p = path.join(ROOT, 'public', it.thumb.replace(/^\//, ''));
    const { data, info } = await sharp(p).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    const step = info.channels;
    const count = data.length / step;
    for (let i = 0; i < data.length; i += step) {
      rSum += data[i];
      gSum += data[i + 1];
      bSum += data[i + 2];
    }
    const r = Math.round(rSum / count);
    const g = Math.round(gSum / count);
    const b = Math.round(bSum / count);
    stats.push({ id: it.id, r, g, b, lum: 0.299 * r + 0.587 * g + 0.114 * b });
  }
  return stats;
}

async function main() {
  const overlaysOnly = process.argv.includes('--overlays-only');
  const gridOnly = process.argv.includes('--grid-only');
  const trueMosaicOnly = process.argv.includes('--true-mosaic');

  if (trueMosaicOnly) {
    console.log(`Building ${COLS}x${ROWS} true color-matched mosaic...`);
    const existing = JSON.parse(await fs.readFile(OUT_JSON, 'utf8'));
    const thumbStats = await computeExistingThumbStats(existing.items);
    const grownCells = await sampleTrueMosaic(
      path.join(ROOT, 'Grown up main.png'),
      existing.items,
      thumbStats
    );
    const childCells = await sampleTrueMosaic(
      path.join(ROOT, 'Childhood main.png'),
      existing.items,
      thumbStats
    );
    await fs.writeFile(
      OUT_JSON,
      JSON.stringify({
        ...existing,
        cols: COLS,
        rows: ROWS,
        grownCells,
        childCells,
      })
    );
    console.log(`Updated mosaicData.json with ${COLS}x${ROWS} true mosaic cells.`);
    return;
  }

  if (overlaysOnly) {
    console.log('Regenerating edge-flood-filled portrait overlays...');
    await generateAlignedOverlay(
      path.join(ROOT, 'Grown up main.png'),
      path.join(ROOT, 'public', 'mosaic-grown.webp')
    );
    await generateAlignedOverlay(
      path.join(ROOT, 'Childhood main.png'),
      path.join(ROOT, 'public', 'mosaic-child.webp')
    );
    console.log('Done updating portrait overlays.');
    return;
  }

  if (gridOnly) {
    console.log('Updating widescreen 28x11 grid & overlays...');
    const existing = JSON.parse(await fs.readFile(OUT_JSON, 'utf8'));
    await generateAlignedOverlay(
      path.join(ROOT, 'Grown up main.png'),
      path.join(ROOT, 'public', 'mosaic-grown.webp')
    );
    await generateAlignedOverlay(
      path.join(ROOT, 'Childhood main.png'),
      path.join(ROOT, 'public', 'mosaic-child.webp')
    );
    const grownGrid = buildUniqueGrid(existing.items.length, 1901);
    const childGrid = buildUniqueGrid(existing.items.length, 2007);
    await fs.writeFile(
      OUT_JSON,
      JSON.stringify({
        ...existing,
        cols: COLS,
        rows: ROWS,
        grownGrid,
        childGrid,
      })
    );
    console.log(`Updated mosaicData.json to ${COLS}x${ROWS}.`);
    return;
  }

  console.log('Generating color thumbs & full-zoom WebPs from All Image/...');
  const items = await processImages();
  console.log(`Processed ${items.length} unique images.`);

  if (items.length === 0) {
    throw new Error('No images processed from All Image/');
  }

  console.log('Generating aligned master portrait overlays...');
  await generateAlignedOverlay(
    path.join(ROOT, 'Grown up main.png'),
    path.join(ROOT, 'public', 'mosaic-grown.webp')
  );
  await generateAlignedOverlay(
    path.join(ROOT, 'Childhood main.png'),
    path.join(ROOT, 'public', 'mosaic-child.webp')
  );

  const grownGrid = buildUniqueGrid(items.length, 1901);
  const childGrid = buildUniqueGrid(items.length, 2007);

  // Split all unique images into 4 categories for scroll sections
  const shuffledIds = seededShuffle(
    items.map((it) => it.id),
    777
  );
  const chunk = Math.ceil(shuffledIds.length / 4);
  const categories = {
    silly: shuffledIds.slice(0, chunk),
    memories: shuffledIds.slice(chunk, chunk * 2),
    throwbacks: shuffledIds.slice(chunk * 2, chunk * 3),
    portraits: shuffledIds.slice(chunk * 3),
  };

  const videos = await processVideos();
  console.log(`Indexed ${videos.length} videos.`);

  await fs.mkdir(path.dirname(OUT_JSON), { recursive: true });
  await fs.writeFile(
    OUT_JSON,
    JSON.stringify({
      cols: COLS,
      rows: ROWS,
      items,
      videos,
      grownGrid,
      childGrid,
      grownOverlay: '/mosaic-grown.webp',
      childOverlay: '/mosaic-child.webp',
      categories,
    })
  );

  console.log(`Wrote mosaicData.json (${items.length} unique photos, ${COLS}x${ROWS} grid)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
