import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MAP_PATH = path.join(ROOT, '.tmp-vibe-pro', 'cdn-map.json');
const TOKEN = process.env.SHOPIFY_CLI_TOKEN || process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
const SHOP = process.env.SHOPIFY_SHOP || 'vaporesso-test.myshopify.com';

if (!TOKEN) {
  console.error('Missing token');
  process.exit(1);
}

async function gql(query, variables) {
  const headers = {'Content-Type': 'application/json'};
  if (TOKEN.startsWith('shpat_') || TOKEN.startsWith('shpua_')) {
    headers['X-Shopify-Access-Token'] = TOKEN;
  } else {
    headers.Authorization = `Bearer ${TOKEN}`;
  }
  const res = await fetch(
    `https://${SHOP}/admin/api/2025-01/graphql.json`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({query, variables}),
    },
  );
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors, null, 2));
  return json.data;
}

const map = JSON.parse(fs.readFileSync(MAP_PATH, 'utf8'));
const ids = Object.values(map).map((v) => v.id);

for (let attempt = 0; attempt < 15; attempt++) {
  const data = await gql(
    `query ResolveFiles($ids: [ID!]!) {
      nodes(ids: $ids) {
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
    }`,
    {ids},
  );

  let pending = 0;
  const byId = {};
  for (const n of data.nodes || []) {
    if (!n) continue;
    byId[n.id] = n;
    if (n.fileStatus !== 'READY') pending += 1;
  }
  console.log(`attempt ${attempt + 1}: pending=${pending}`);
  if (pending > 0) {
    await new Promise((r) => setTimeout(r, 2500));
    continue;
  }

  const out = {};
  for (const [local, meta] of Object.entries(map)) {
    const n = byId[meta.id];
    const url = n?.image?.url || n?.url || null;
    out[local] = {...meta, url, status: n?.fileStatus || meta.status};
    console.log(`${meta.cdnName} => ${url}`);
  }
  fs.writeFileSync(MAP_PATH, JSON.stringify(out, null, 2));
  process.exit(0);
}

console.error('Timed out waiting for READY');
process.exit(1);
