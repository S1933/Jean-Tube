import fs from 'fs';
import path from 'path';
import ffmpeg from 'fluent-ffmpeg';

const VIDEOS_DIR = path.resolve('Videos');
const THUMBNAILS_DIR = path.resolve('thumbnails');
const OUTPUT_FILE = path.resolve('src/data/videos.ts');

const videoFiles = fs.readdirSync(VIDEOS_DIR).filter(f => f.endsWith('.mp4'));
const thumbnailFiles = fs.readdirSync(THUMBNAILS_DIR).filter(f => f.endsWith('.jpg'));

const thumbnailMap = new Map();
thumbnailFiles.forEach(t => {
  const name = t.replace(/\.(jpg|jpeg|png)$/i, '');
  thumbnailMap.set(name, t);
});

function getDuration(videoPath) {
  return new Promise((resolve) => {
    ffmpeg.ffprobe(videoPath, (err, metadata) => {
      if (err) { resolve('00:00'); return; }
      const duration = metadata.format.duration || 0;
      const minutes = Math.floor(duration / 60);
      const seconds = Math.floor(duration % 60);
      resolve(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    });
  });
}

async function generate() {
  let id = 1;
  const videos = [];

  for (const videoFile of videoFiles) {
    const nameWithoutExt = videoFile.replace(/\.[^/.]+$/, '');
    const thumbnail = thumbnailMap.get(nameWithoutExt) || 'default.jpg';
    const duration = await getDuration(path.join(VIDEOS_DIR, videoFile));

    videos.push(`  { id: ${id}, title: "${nameWithoutExt}", filename: "${videoFile}", thumbnail: "${thumbnail}", views: "${(Math.random() * 5 + 1).toFixed(1)}M", duration: "${duration}", channel: "Disney", avatar: "https://via.placeholder.com/40" }`);
    id++;
  }

  const content = `export interface Video {
  id: number;
  title: string;
  filename: string;
  thumbnail: string;
  views: string;
  duration: string;
  channel: string;
  avatar: string;
}
export const videos: Video[] = [${videos.join(',\n')}];`;

  fs.writeFileSync(OUTPUT_FILE, content);
  console.log(`Generated ${videos.length} videos in ${OUTPUT_FILE}`);
}

generate();
