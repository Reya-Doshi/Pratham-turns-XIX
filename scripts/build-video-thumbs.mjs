import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();
const ALL_IMAGE_DIR = path.join(ROOT, 'All Image');
const VIDEO_THUMBS_DIR = path.join(ROOT, 'public', 'video-thumbs');
const MOSAIC_JSON = path.join(ROOT, 'src', 'data', 'mosaicData.json');

async function main() {
  await fs.mkdir(VIDEO_THUMBS_DIR, { recursive: true });
  const data = JSON.parse(await fs.readFile(MOSAIC_JSON, 'utf8'));
  const uniqueVideos = (data.videos || [])
    .filter((v) => !/\(1\)\.[^.]+$/i.test(v.name))
    .slice(0, 52);

  const updated = [];
  for (let i = 0; i < uniqueVideos.length; i++) {
    const vid = uniqueVideos[i];
    const srcPath = path.join(ALL_IMAGE_DIR, vid.name);
    const outName = `v_${String(i).padStart(2, '0')}.webp`;
    const outPath = path.join(VIDEO_THUMBS_DIR, outName);

    try {
      await execFileAsync('ffmpeg', [
        '-y',
        '-ss',
        '0.5',
        '-i',
        srcPath,
        '-vframes',
        '1',
        '-vf',
        'scale=280:-1',
        '-q:v',
        '75',
        outPath,
      ]);
      updated.push({ ...vid, thumb: `/video-thumbs/${outName}` });
    } catch {
      // Fallback: try frame at 0s if video is shorter than 0.5s
      try {
        await execFileAsync('ffmpeg', [
          '-y',
          '-i',
          srcPath,
          '-vframes',
          '1',
          '-vf',
          'scale=280:-1',
          '-q:v',
          '75',
          outPath,
        ]);
        updated.push({ ...vid, thumb: `/video-thumbs/${outName}` });
      } catch {
        updated.push(vid);
      }
    }
  }

  data.videos = updated;
  await fs.writeFile(MOSAIC_JSON, JSON.stringify(data));
  console.log(`Generated ${updated.filter((v) => v.thumb).length} video thumbnails.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
