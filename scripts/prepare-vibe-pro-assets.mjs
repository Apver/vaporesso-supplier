/**
 * Copy Web/Mob design exports into public/vibe-pro with CDN filenames.
 *
 *   node scripts/prepare-vibe-pro-assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'vibe-pro');
const MANIFEST = path.join(ROOT, '.tmp-vibe-pro', 'asset-manifest.json');

const WEB = path.join(
  process.env.USERPROFILE || '',
  'Documents',
  'WXWorkLocalPro_data',
  'Profiles',
  '294D7761A5C49810ACCCE9C78EAF1892',
  'Cache',
  'chat',
  'file',
  '202612',
  'VIBE PRO 网页导图',
  'Web',
);
const MOB = path.join(path.dirname(WEB), 'Mob');

const EXTS = ['.webp', '.png', '.jpg', '.jpeg', '.svg'];

function pick(dir, bases) {
  for (const base of bases) {
    for (const ext of EXTS) {
      const p = path.join(dir, `${base}${ext}`);
      if (fs.existsSync(p)) return p;
    }
  }
  return null;
}

const webMap = [
  ['vibe-pro-01-kv', ['01-kv']],
  ['vibe-pro-02-brief', ['02']],
  ['vibe-pro-03-1-capacity', ['03-1']],
  ['vibe-pro-03-2-dual', ['03-2']],
  ['vibe-pro-03-3-adaptive', ['03-3']],
  ['vibe-pro-03-4-boost', ['03-4']],
  ['vibe-pro-03-5-pod', ['03-5']],
  ['vibe-pro-03-6-compat', ['03-6']],
  ['vibe-pro-04-battery-visual', ['04']],
  ['vibe-pro-05-dual-logo', ['05 icon', '05-icon']],
  ['vibe-pro-05-dual-eco', ['05-1']],
  ['vibe-pro-05-dual-boost', ['05-2']],
  ['vibe-pro-06-1', ['06-1']],
  ['vibe-pro-06-2', ['06-2']],
  ['vibe-pro-06-3', ['06-3']],
  ['vibe-pro-07-1-pod', ['07-1']],
  ['vibe-pro-07-2-pod', ['07-2']],
  ['vibe-pro-07-3-pod', ['07-3']],
  ['vibe-pro-08-device', ['08-1']],
  ['vibe-pro-08-ui-modes', ['08-2']],
  ['vibe-pro-08-ui-lock', ['08-3']],
  ['vibe-pro-08-ui-menu', ['08-4']],
  ['vibe-pro-08-ui-power', ['08-5']],
  ['vibe-pro-08-click-icon', ['08-icon']],
  ['vibe-pro-09-themes-device', ['09-1']],
  ['vibe-pro-09-theme-1', ['09-2']],
  ['vibe-pro-09-theme-2', ['09-3']],
  ['vibe-pro-09-theme-3', ['09-4']],
  ['vibe-pro-09-theme-4', ['09-5']],
  ['vibe-pro-10-1', ['10-1']],
  ['vibe-pro-10-2', ['10-2']],
  ['vibe-pro-10-3', ['10-3']],
  ['vibe-pro-11-end-device', ['11']],
];

const mobMap = [
  ['vibe-pro-01-kv-mob', ['Mob-01-kv']],
  ['vibe-pro-02-brief-mob', ['Mob-02']],
  ['vibe-pro-03-1-capacity-mob', ['Mob-03-1']],
  ['vibe-pro-03-2-dual-mob', ['Mob-03-2']],
  ['vibe-pro-03-3-adaptive-mob', ['Mob-03-3']],
  ['vibe-pro-03-4-boost-mob', ['Mob-03-4']],
  ['vibe-pro-03-5-pod-mob', ['Mob-03-5']],
  ['vibe-pro-03-6-compat-mob', ['Mob-03-6']],
  ['vibe-pro-04-battery-visual-mob', ['Mob-04']],
  ['vibe-pro-05-dual-eco-mob', ['Mob-05-1']],
  ['vibe-pro-05-dual-boost-mob', ['Mob-05-2']],
  ['vibe-pro-06-1-mob', ['Mob-06-1']],
  ['vibe-pro-06-2-mob', ['Mob-06-2']],
  ['vibe-pro-06-3-mob', ['Mob-06-3']],
  ['vibe-pro-08-device-mob', ['Mob-08-1']],
  ['vibe-pro-08-ui-modes-mob', ['Mob-08-2']],
  ['vibe-pro-08-ui-lock-mob', ['Mob-08-3']],
  ['vibe-pro-08-ui-menu-mob', ['Mob-08-4']],
  ['vibe-pro-08-ui-power-mob', ['Mob-08-5']],
  ['vibe-pro-09-themes-device-mob', ['Mob-09-1']],
  ['vibe-pro-09-theme-1-mob', ['Mob-09-2']],
  ['vibe-pro-09-theme-2-mob', ['Mob-09-3']],
  ['vibe-pro-09-theme-3-mob', ['Mob-09-4']],
  ['vibe-pro-09-theme-4-mob', ['Mob-09-5']],
  ['vibe-pro-10-1-mob', ['Mob-10-1']],
  ['vibe-pro-10-2-mob', ['Mob-10-2']],
  ['vibe-pro-10-3-mob', ['Mob-10-3']],
];

if (!fs.existsSync(WEB)) {
  console.error('Web folder not found:', WEB);
  process.exit(1);
}
if (!fs.existsSync(MOB)) {
  console.error('Mob folder not found:', MOB);
  process.exit(1);
}

fs.mkdirSync(OUT, {recursive: true});
for (const f of fs.readdirSync(OUT)) {
  fs.unlinkSync(path.join(OUT, f));
}

const manifest = {};

function copySet(map, dir, label) {
  for (const [cdnBase, bases] of map) {
    const src = pick(dir, bases);
    if (!src) {
      console.warn(`MISSING ${label} ${cdnBase} (${bases.join('|')})`);
      continue;
    }
    const ext = path.extname(src).toLowerCase();
    const destName = `${cdnBase}${ext}`;
    fs.copyFileSync(src, path.join(OUT, destName));
    manifest[cdnBase] = {file: destName, from: path.basename(src), label};
    console.log(`${label} ${destName} <- ${path.basename(src)}`);
  }
}

copySet(webMap, WEB, 'WEB');
copySet(mobMap, MOB, 'MOB');

fs.mkdirSync(path.dirname(MANIFEST), {recursive: true});
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Wrote ${MANIFEST} (${Object.keys(manifest).length} files)`);
