#!/usr/bin/env node
// One-off PWA icon rasterizer.
// Builds a wax-stamp icon (per spec aesthetic) and writes:
//   public/icons/icon-192.png
//   public/icons/icon-512.png
//   public/icons/icon-512-maskable.png  (extra padding for Android mask safe zone)
//   public/favicon.svg                   (replaces the Vite default)

import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, '../public/icons');
const FAVICON_PATH = resolve(__dirname, '../public/favicon.svg');

mkdirSync(OUT_DIR, { recursive: true });

// Spec colors
const FOREST_DEEP = '#3d5840';
const FOREST_SHADOW = '#2c4030';
const IRON = '#B0552B';
const IRON_DEEP = '#7a3a1c';
const IRON_HIGHLIGHT = '#d56a3a';
const PARCHMENT = '#F2EAD0';

/**
 * Build a square SVG icon. `stampScale` = stamp diameter as a fraction of the
 * canvas (0..1). Use ~0.55 for the standard icon, ~0.42 for the maskable
 * variant so Android's safe-zone mask doesn't crop into the stamp.
 */
function buildIcon(size, stampScale) {
  const cx = size / 2;
  const cy = size / 2;
  const stampR = (size * stampScale) / 2;
  const innerDotR = stampR * 0.12;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="40%" r="75%">
      <stop offset="0%" stop-color="${FOREST_DEEP}"/>
      <stop offset="100%" stop-color="${FOREST_SHADOW}"/>
    </radialGradient>
    <radialGradient id="wax" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="${IRON_HIGHLIGHT}"/>
      <stop offset="55%" stop-color="${IRON}"/>
      <stop offset="100%" stop-color="${IRON_DEEP}"/>
    </radialGradient>
    <filter id="waxshadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="${size * 0.012}"/>
    </filter>
  </defs>

  <rect width="${size}" height="${size}" fill="url(#bg)"/>

  <!-- Wax stamp drop shadow -->
  <circle cx="${cx + size * 0.008}" cy="${cy + size * 0.018}" r="${stampR}" fill="rgba(0,0,0,0.45)" filter="url(#waxshadow)"/>

  <!-- Wax stamp body -->
  <circle cx="${cx}" cy="${cy}" r="${stampR}" fill="url(#wax)" stroke="${IRON_DEEP}" stroke-width="${stampR * 0.04}"/>

  <!-- Inner ring (the impressed edge of the seal) -->
  <circle cx="${cx}" cy="${cy}" r="${stampR * 0.85}" fill="none" stroke="${PARCHMENT}" stroke-width="${stampR * 0.025}" opacity="0.45"/>

  <!-- Center mark — a parchment dot, the "stamp impression" -->
  <circle cx="${cx}" cy="${cy}" r="${innerDotR}" fill="${PARCHMENT}" opacity="0.85"/>
</svg>`;
}

const standard = buildIcon(512, 0.55);
const maskable = buildIcon(512, 0.42);

await Promise.all([
  sharp(Buffer.from(standard)).resize(192, 192).png({ compressionLevel: 9 }).toFile(`${OUT_DIR}/icon-192.png`),
  sharp(Buffer.from(standard)).png({ compressionLevel: 9 }).toFile(`${OUT_DIR}/icon-512.png`),
  sharp(Buffer.from(maskable)).png({ compressionLevel: 9 }).toFile(`${OUT_DIR}/icon-512-maskable.png`),
]);

// Tiny favicon (smaller stamp visible at 32×32)
const faviconSvg = buildIcon(64, 0.7);
writeFileSync(FAVICON_PATH, faviconSvg);

console.log(`Wrote icons → ${OUT_DIR}`);
console.log(`Wrote favicon → ${FAVICON_PATH}`);
