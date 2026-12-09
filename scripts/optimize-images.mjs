// Resizes and compresses the original site photos into public/media as WebP.
// Usage: node scripts/optimize-images.mjs <folder-with-original-downloads>
// Each image is written at two widths (<name>-<w>.webp) for srcset. Originals are not committed.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) { console.error('Pass the folder with the original downloads'); process.exit(1); }
const out = path.resolve('public/media');
fs.mkdirSync(out, { recursive: true });

const FULL = [960, 1920], HALF = [720, 1440], CARD = [520, 1040], FACE = [400, 800];
// name: [source file, widths, optional focal crop]
const map = {
  'shala': ['video-frame-shala.png', HALF],
  'welcome': ['front__images__home__Welcome-to-Inner-Yoga-Training.jpeg', HALF],
  'journey': ['front__images__home__Transformational-Journey.webp', HALF],
  'why': ['front__images__home__Why-Choose-IY.jpeg', HALF],
  'transformation': ['front__images__home__Transformation-Beyond-Teaching.jpeg', FULL],
  'journey-awaits': ['front__images__home__The-Journey-Awaits.jpeg', HALF],
  'georgina': ['front__images__Georgina-25.JPG', [520, 1024]],
  'jose': ['uploads__2__2026-03__jose_luis_jimenez_inner_yoga_training.webp', FACE],
  'wine': ['uploads__2__2026-03__wine.png', FACE],
  'ravinjay': ['uploads__1__2025-04__drravinjay4_1.jpg', FACE],
  'marc': ['uploads__1__2025-04__marc.jpeg', FACE],
  'azadi-lounge': ['front__images__azadi_retreat_lounge-e1659543277702-1-min-1.jpeg', [400, 724]],
  'pool-lounge': ['front__images__accommodations__pool-and-lounge.webp', FULL],
  'pool': ['front__images__accommodations__Pool.webp', HALF],
  'room-outside': ['front__images__accommodations__azadi-retreat-outside-room.webp', HALF],
  'room-private-ext': ['front__images__accommodations__azadi-retreat-private-room-exterior.webp', HALF],
  'room-private': ['front__images__accommodations__azadi-retreat-private-room.webp', HALF],
  'room-twin': ['front__images__accommodations__azadi-retreat-twin-room.webp', HALF],
  'room-triple': ['front__images__accommodations__azadi-triple-room.webp', HALF],
  'pool-time': ['front__images__accommodations__pool-time.webp', CARD],
  'relaxing': ['front__images__accommodations__relaxing-in-room.webp', CARD],
  'rice-field': ['front__images__accommodations__surrounding-rice-field-view.webp', FULL],
  'flower-circle': ['front__images__fec_s_8Q.jpeg', HALF],
  'contact': ['front__images__contact.jpeg', HALF],
  'banner-200': ['front__images__bali200__BannerPhoto.jpeg', FULL],
  'included': ['front__images__bali100__WhatsIncluded.jpeg', HALF],
  'beyond-mat': ['front__images__bali200__BeyondtheMat.jpeg', CARD],
  'find-purpose': ['front__images__bali200__FindYourPurpose.jpeg', CARD],
  'real-life': ['front__images__bali200__TrainingDesignedforRealLife.jpeg', HALF],
  'typical-day': ['front__images__bali200__TypicalDay.jpeg', HALF],
  'why-change': ['front__images__bali200__WhyThisTrainingWillChangeYourLife.jpeg', CARD],
  'trainings': ['assets__images__Trainings_Page.webp', FULL],
  'curriculum': ['front__images__bali200__opt__curriculum-1000.webp', [520, 1000]],
  'teaching-circle': ['front__images__bali200__opt__intro-1200.webp', [600, 1200]],
  'meditation': ['front__images__bali200__opt__meditation-900.webp', [480, 900]],
  'garden-walk': ['front__images__bali200__opt__why-bali-800.webp', [400, 800]],
  'yin-butterfly': ['front__images__bali200__opt__yin-butterfly-1000.webp', [520, 1000]],
  'yin-hero': ['images__100hour__GNEGTJjQ.webp', FULL],
  'yin-bolster': ['images__100hour__RUeFTT_w.webp', HALF],
  'yin-group': ['images__100hour__w49kgjlg.webp', HALF],
  'yin-legs': ['images__100hour__yLjrwXzQ.webp', HALF],
  'adv-hero': ['front__images__300-hour__Morning_two_Selects_-_HIgh_Res-00383_compressed.webp', FULL],
  'adv-assist': ['front__images__300-hour__48EgPiAg_compressed.webp', CARD],
  'adv-backbend': ['front__images__300-hour__5JMeTXmA_compressed.webp', CARD],
  'adv-adjust': ['front__images__300-hour__87ooRRLw_compressed.webp', CARD],
  'adv-laugh': ['front__images__300-hour__QVqaIpCA_compressed.webp', HALF],
};

let total = 0;
const manifest = {};
for (const [name, [file, widths]] of Object.entries(map)) {
  const input = path.join(src, file);
  const meta = await sharp(input).metadata();
  const ws = [...new Set(widths.map((w) => Math.min(w, meta.width)))];
  for (const w of ws) {
    const dest = path.join(out, `${name}-${w}.webp`);
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w > 1000 ? 68 : 72, effort: 6 }).toFile(dest);
    total += fs.statSync(dest).size;
  }
  manifest[name] = { w: ws, ratio: +(meta.width / meta.height).toFixed(4) };
}
fs.writeFileSync('src/lib/media.json', JSON.stringify(manifest, null, 1));
console.log(`${Object.keys(map).length} images, ${(total / 1048576).toFixed(2)} MB written to public/media`);
