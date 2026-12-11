/**
 * Builds the Hero IPTV brand files (run with: npm run assets).
 * Mark: a white H whose crossbar is a play triangle, on a scarlet rounded tile.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#0b1020', panel: '#121a30', panel2: '#17213a', line: '#2a3656', red: '#d92b3d', ice: '#bcd8f0', text: '#eef2fa', muted: '#9fb0cc' };
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="10" fill="${C.red}"/>
  <path d="M19 16v32M45 16v32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
  <path d="M27 25l12 7-12 7z" fill="${C.ice}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="230" height="64" viewBox="0 0 230 64">
  <g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="31" font-weight="700" fill="${C.text}">Hero</text>
  <text x="156" y="43" font-family="${FONT}" font-size="31" font-weight="700" fill="${C.red}">IPTV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const esc = (t) => t.replace(/&/g, '&amp;');

/** Flat cover: title on navy, scarlet side bar, a stack of thin lines and one ice-blue play triangle. */
function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="110" dy="${i === 0 ? 0 : 68}">${esc(l)}</tspan>`).join('');
  const stripes = [0, 1, 2, 3, 4].map((i) => `<rect x="${w - 330 + i * 34}" y="${h / 2 - 160}" width="14" height="320" rx="7" fill="${C.panel2}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <rect width="26" height="${h}" fill="${C.red}"/>
  ${stripes}
  <path d="M${w - 235} ${h / 2 - 50}l100 58-100 58z" fill="${C.ice}"/>
  <text x="110" y="${h / 2 - 105}" font-family="${FONT}" font-size="26" font-weight="700" fill="${C.red}" letter-spacing="3">${esc(kicker)}</text>
  <text x="110" y="${h / 2 - 20}" font-family="${FONT}" font-size="60" font-weight="700" fill="${C.text}">${tspans}</text>
  <text x="110" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="600" fill="${C.muted}">Hero IPTV</text>
</svg>`;
}

/** Figure: numbered rows. */
function figureSvg(title, rows) {
  const w = 1200, h = 150 + rows.length * 96;
  const items = rows.map((r, i) => {
    const y = 124 + i * 96;
    return `<rect x="60" y="${y}" width="1080" height="76" rx="8" fill="${C.panel2}"/>
    <circle cx="106" cy="${y + 38}" r="20" fill="${C.red}"/>
    <text x="106" y="${y + 46}" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" fill="#fff">${i + 1}</text>
    <text x="148" y="${y + 34}" font-family="${FONT}" font-size="25" font-weight="600" fill="${C.text}">${esc(r[0])}</text>
    <text x="148" y="${y + 60}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="14" fill="${C.ink}"/>
  <text x="60" y="76" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.ice}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/heroiptv-mark.svg'), markSvg());
  await writeFile(out('public/brand/heroiptv-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/heroiptv-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/heroiptv-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <rect width="22" height="630" fill="${C.red}"/>
    <path d="M880 190l230 135-230 135z" fill="${C.panel2}"/>
    <g transform="translate(90 90) scale(1.6)">${markInner()}</g>
    <text x="90" y="300" font-family="${FONT}" font-size="86" font-weight="700" fill="${C.text}">Hero IPTV</text>
    <text x="90" y="372" font-family="${FONT}" font-size="40" font-weight="600" fill="${C.ice}">A straightforward IPTV subscription</text>
    <text x="90" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50,000+ channels · 200,000+ VOD · 4K · free trial</text>
    <rect x="90" y="490" width="230" height="52" rx="8" fill="${C.red}"/>
    <text x="205" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="#fff">heroiptv.shop</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/heroiptv-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, 'CHOOSING A PLAN', ['Choose the right', 'IPTV plan']), 'hr-cover-plan.webp');
  await webp(coverSvg(1200, 800, 'FIX IT YOURSELF', ['Stop IPTV', 'buffering']), 'hr-cover-buffering.webp');
  await webp(figureSvg('Six questions before you pick a plan', [
    ['What do you watch?', 'Sports, series, languages and the days you watch'],
    ['How many screens at once?', 'Count the devices that can be on together'],
    ['What is the monthly cost?', 'Divide the total by the number of months'],
    ['Does your device work?', 'Read its install guide and check the TV guide'],
    ['Who answers questions?', 'Write to support before you pay'],
    ['Is your line fast enough?', 'About 10 Mbps for Full HD, 25 Mbps or more for 4K'],
  ]), 'hr-fig-plan.webp');
  await webp(figureSvg('Where a stream can slow down', [
    ['The server and the internet', 'Sends the video and carries it to your street'],
    ['Router and Wi-Fi or cable', 'Walls, distance and neighbours slow Wi-Fi'],
    ['Device and player app', 'Old hardware, a full storage or a stuck app stalls playback'],
  ]), 'hr-fig-buffering.webp');
  console.log('assets done');
}
main();
