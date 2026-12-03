/**
 * Upload VIBE PRO assets from public/vibe-pro to Shopify Files CDN.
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

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
};

if (!TOKEN) {
  console.error('Missing SHOPIFY_CLI_TOKEN / SHOPIFY_ADMIN_ACCESS_TOKEN');
  process.exit(1);
}

if (!fs.existsSync(ASSET_DIR)) {
  console.error(`Missing ${ASSET_DIR}. Run: node scripts/prepare-vibe-pro-assets.mjs`);
  process.exit(1);
}

const FILES = fs
  .readdirSync(ASSET_DIR)
  .filter((f) => MIME[path.extname(f).toLowerCase()])
  .sort();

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
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(cdnName).toLowerCase();
  const mimeType = MIME[ext] || 'application/octet-stream';
  const contentType = ext === '.svg' ? 'FILE' : 'IMAGE';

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

  const fileInput = {
    originalSource: target.resourceUrl,
    contentType,
    filename: cdnName,
    alt: cdnName,
  };
  // GENERIC_FILE (svg 等) 不支持 REPLACE
  if (contentType === 'IMAGE') {
    fileInput.duplicateResolutionMode = 'REPLACE';
  }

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
      files: [fileInput],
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
  try {
    const result = await uploadOne(name);
    mapping[name] = result;
    console.log(result.status || 'ok', result.url || '');
  } catch (err) {
    console.log('FAIL');
    console.error(err.message || err);
  }
}
fs.mkdirSync(path.dirname(OUT_MAP), {recursive: true});
fs.writeFileSync(OUT_MAP, JSON.stringify(mapping, null, 2));
console.log(`Wrote ${OUT_MAP}`);
