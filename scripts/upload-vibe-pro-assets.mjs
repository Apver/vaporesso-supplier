/**
 * Upload VIBE PRO split assets to Shopify Files CDN.
 *
 *   $env:SHOPIFY_CLI_TOKEN="..."
 *   node scripts/upload-vibe-pro-assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSET_DIR = path.join(ROOT, 'public', 'vibe-pro');
const OUT_MAP = path.join(ROOT, '.tmp-vibe-pro', 'cdn-map.json');
const API_VERSION = '2025-01';

const SHOP = (process.env.SHOPIFY_SHOP || 'vaporesso-test.myshopify.com').replace(
  /^https?:\/\//,
  '',
);
const TOKEN =
  process.env.SHOPIFY_ADMIN_ACCESS_TOKEN || process.env.SHOPIFY_CLI_TOKEN;

const FILES = [
  'vibe-pro-01-kv.png',
  'vibe-pro-02-brief.png',
  'vibe-pro-03-1-capacity.png',
  'vibe-pro-03-2-dual.png',
  'vibe-pro-03-3-adaptive.png',
  'vibe-pro-03-4-boost.png',
  'vibe-pro-03-5-pod.png',
  'vibe-pro-03-6-compat.png',
  'vibe-pro-04-battery-visual.png',
  'vibe-pro-05-dual-logo.png',
  'vibe-pro-05-dual-eco.png',
  'vibe-pro-05-dual-boost.png',
  'vibe-pro-06-1.png',
  'vibe-pro-06-2.png',
  'vibe-pro-06-3.png',
  'vibe-pro-07-1-pod.png',
  'vibe-pro-07-2-pod.png',
  'vibe-pro-07-3-pod.png',
  'vibe-pro-08-device.png',
  'vibe-pro-08-ui-modes.png',
  'vibe-pro-08-ui-lock.png',
  'vibe-pro-08-ui-menu.png',
  'vibe-pro-08-ui-power.png',
  'vibe-pro-09-themes-device.png',
  'vibe-pro-09-theme-1.png',
  'vibe-pro-09-theme-2.png',
  'vibe-pro-09-theme-3.png',
  'vibe-pro-09-theme-4.png',
  'vibe-pro-10-1.png',
  'vibe-pro-10-2.png',
  'vibe-pro-10-3.png',
  'vibe-pro-11-end-device.png',
];

if (!TOKEN) {
  console.error('Missing SHOPIFY_CLI_TOKEN / SHOPIFY_ADMIN_ACCESS_TOKEN');
  process.exit(1);
}

async function adminGraphql(query, variables) {
  const headers = {'Content-Type': 'application/json'};
  if (TOKEN.startsWith('shpat_') || TOKEN.startsWith('shpua_')) {
    headers['X-Shopify-Access-Token'] = TOKEN;
  } else {
    headers.Authorization = `Bearer ${TOKEN}`;
  }
  const res = await fetch(
    `https://${SHOP}/admin/api/${API_VERSION}/graphql.json`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({query, variables}),
    },
  );
  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(JSON.stringify(json.errors || json, null, 2));
  }
  return json.data;
}

async function uploadOne(cdnName) {
  const filePath = path.join(ASSET_DIR, cdnName);
  if (!fs.existsSync(filePath)) {
    console.warn(`SKIP missing ${cdnName}`);
    return null;
  }
  const buf = fs.readFileSync(filePath);
  const mimeType = 'image/png';

  const staged = await adminGraphql(
    `mutation stagedUploadsCreate($input: [StagedUploadInput!]!) {
      stagedUploadsCreate(input: $input) {
        stagedTargets { url resourceUrl parameters { name value } }
        userErrors { field message }
      }
    }`,
    {
      input: [
        {
          filename: cdnName,
          mimeType,
          resource: 'FILE',
          httpMethod: 'POST',
        },
      ],
    },
  );
  if (staged.stagedUploadsCreate.userErrors?.length) {
    throw new Error(JSON.stringify(staged.stagedUploadsCreate.userErrors));
  }
  const target = staged.stagedUploadsCreate.stagedTargets[0];
  const form = new FormData();
  for (const p of target.parameters) form.append(p.name, p.value);
  form.append('file', new Blob([buf], {type: mimeType}), cdnName);
  const up = await fetch(target.url, {method: 'POST', body: form});
  if (!up.ok) throw new Error(`upload ${cdnName} ${up.status}`);

  const created = await adminGraphql(
    `mutation fileCreate($files: [FileCreateInput!]!) {
      fileCreate(files: $files) {
        files {
          ... on MediaImage {
            id
            fileStatus
            image { url }
          }
          ... on GenericFile {
            id
            fileStatus
            url
          }
        }
        userErrors { field message }
      }
    }`,
    {
      files: [
        {
          originalSource: target.resourceUrl,
          contentType: 'IMAGE',
          filename: cdnName,
          alt: cdnName,
          duplicateResolutionMode: 'REPLACE',
        },
      ],
    },
  );
  if (created.fileCreate.userErrors?.length) {
    throw new Error(JSON.stringify(created.fileCreate.userErrors));
  }
  const file = created.fileCreate.files[0];
  return {
    id: file?.id,
    status: file?.fileStatus,
    url: file?.image?.url || file?.url || null,
    cdnName,
  };
}

const mapping = {};
for (const name of FILES) {
  process.stdout.write(`Uploading ${name} ... `);
  const result = await uploadOne(name);
  if (result) {
    mapping[name] = result;
    console.log(result.status);
  }
}
fs.mkdirSync(path.dirname(OUT_MAP), {recursive: true});
fs.writeFileSync(OUT_MAP, JSON.stringify(mapping, null, 2));
console.log(`Wrote ${OUT_MAP}`);
