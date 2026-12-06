import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const iconsDirectory = join(root, 'public', 'icons');

const SIZES = [72, 96, 128, 144, 152, 192, 384, 512];
const FAVICON_SIZES = [16, 32];
const APPLE_TOUCH_SIZE = 180;

function dots() {
  return Array.from({ length: 12 }, (_, index) => {
    const angle = ((index * 30 - 90) * Math.PI) / 180;
    const x = (256 + Math.cos(angle) * 168).toFixed(2);
    const y = (256 + Math.sin(angle) * 168).toFixed(2);
    const active = index === 0;

    return `<circle cx="${x}" cy="${y}" r="${active ? 17 : 9}" fill="${active ? '#e6a15c' : '#6b8dff'}" fill-opacity="${active ? 1 : 0.82}" />`;
  }).join('');
}

function iconSvg({ maskable = false } = {}) {
  const artworkScale = maskable ? 0.76 : 0.86;
  const background = maskable
    ? '<rect width="512" height="512" fill="url(#background)" />'
    : '<rect width="512" height="512" rx="112" fill="url(#background)" />';

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <defs>
        <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0a0e14" />
          <stop offset="0.55" stop-color="#101a28" />
          <stop offset="1" stop-color="#0a0e14" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#3657a4" stop-opacity="0.42" />
          <stop offset="0.65" stop-color="#3657a4" stop-opacity="0.08" />
          <stop offset="1" stop-color="#3657a4" stop-opacity="0" />
        </radialGradient>
      </defs>
      ${background}
      <g transform="translate(256 256) scale(${artworkScale}) translate(-256 -256)">
        <circle cx="256" cy="256" r="210" fill="url(#glow)" />
        <circle cx="256" cy="256" r="168" fill="none" stroke="#6b8dff" stroke-opacity="0.5" stroke-width="9" />
        <circle
          cx="256"
          cy="256"
          r="120"
          fill="none"
          stroke="#6b8dff"
          stroke-opacity="0.24"
          stroke-width="3"
          stroke-dasharray="6 11"
        />
        ${dots()}
        <circle cx="256" cy="256" r="48" fill="#0f1723" stroke="#6b8dff" stroke-opacity="0.55" stroke-width="6" />
        <circle cx="256" cy="256" r="14" fill="#e6a15c" />
      </g>
    </svg>
  `;
}

async function writePng(name, size, svg) {
  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(join(iconsDirectory, name));
}

await mkdir(iconsDirectory, { recursive: true });

const standardSvg = iconSvg();
const maskableSvg = iconSvg({ maskable: true });

await Promise.all([
  ...SIZES.map((size) => writePng(`icon-${size}x${size}.png`, size, standardSvg)),
  ...FAVICON_SIZES.map((size) => writePng(`favicon-${size}x${size}.png`, size, standardSvg)),
  writePng(`icon-maskable-192x192.png`, 192, maskableSvg),
  writePng(`icon-maskable-512x512.png`, 512, maskableSvg),
  writePng('apple-touch-icon.png', APPLE_TOUCH_SIZE, standardSvg),
]);

console.log(`Generated ${SIZES.length + FAVICON_SIZES.length + 3} PNG icons in public/icons.`);
