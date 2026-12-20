// FHU Trawex: Produktdateien -> products.json, Beschreibungen PL -> DE/EN/UK.
// Zugangsdaten stehen nur in den Netlify-Variablen, nie in diesem Repository.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';

const account = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim();
const token = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
const site = (process.env.URL || 'https://fhu-trawex.netlify.app').replace(/\/$/, '');
const api = process.env.TRAWEX_TEST_API || 'https://api.cloudflare.com/client/v4';
const model = '@cf/meta/m2m100-1.2b';
const directory = 'content/products';
const memoryFile = 'translations.json';
const languages = ['de', 'en', 'uk'];
const names = { pl: 'polish', de: 'german', en: 'english', uk: 'ukrainian' };
const MAX_REQUESTS = 300;
const deadline = Date.now() + 120000; // ein Build darf nie endlos warten

// ---------- Gespeicherte Übersetzungen der letzten Veröffentlichung ----------
async function loadMemory() {
  try {
    const response = await fetch(`${site}/${memoryFile}?t=${Date.now()}`, { signal: AbortSignal.timeout(10000) });
    if (response.status === 404) return {};
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  } catch (error) {
    console.warn(`Saved translations not available (${error.message}).`);
    return {};
  }
}

const memory = await loadMemory();
const used = {}; // nur aktuell gebrauchte Übersetzungen werden weitergegeben
const stats = { reused: 0, translated: 0, polish: 0 };
let requests = 0;
let stopped = !account || !token;
let useNames = false;
if (stopped) console.warn('CLOUDFLARE_ACCOUNT_ID / CLOUDFLARE_API_TOKEN missing: new texts stay Polish.');

const keyOf = (text, language) => crypto.createHash('sha256').update(`${model}|pl|${language}|${text}`).digest('hex').slice(0, 32);

async function request(text, language) {
  requests++;
  const response = await fetch(`${api}/accounts/${encodeURIComponent(account)}/ai/run/${model}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      source_lang: useNames ? names.pl : 'pl',
      target_lang: useNames ? names[language] : language,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const payload = await response.json();
  const result = payload?.result?.translated_text;
  if (payload?.success === false || typeof result !== 'string' || !result.trim()) throw new Error('empty answer');
  return result.trim();
}

// Liefert die Übersetzung oder null (dann wird Polnisch gezeigt).
async function translateSegment(text, language) {
  if (!/\p{L}/u.test(text)) return text;
  const key = keyOf(text, language);
  if (typeof used[key] === 'string') return used[key];
  if (typeof memory[key] === 'string' && memory[key].trim()) {
    stats.reused++;
    return (used[key] = memory[key]);
  }
  for (let attempt = 0; attempt < 2; attempt++) {
    if (stopped || requests >= MAX_REQUESTS || Date.now() > deadline) return null;
    try {
      const result = await request(text, language);
      stats.translated++;
      return (used[key] = result);
    } catch (error) {
      console.warn(`Translation ${language}: ${error.message}`);
      if (error.status === 400 && !useNames) { useNames = true; continue; }
      // Schlüssel falsch, gesperrt oder Tageslimit erreicht: nicht weiter anfragen.
      if ([401, 403, 404, 429].includes(error.status)) { stopped = true; return null; }
    }
  }
  return null;
}

// Absätze bleiben erhalten, lange Absätze werden an Satzenden geteilt.
function split(line) {
  if (line.length <= 600) return [line];
  const parts = [''];
  for (const sentence of line.split(/(?<=[.!?])\s+/)) {
    const last = parts.at(-1);
    if (last && last.length + sentence.length > 600) parts.push(sentence);
    else parts[parts.length - 1] = last ? `${last} ${sentence}` : sentence;
  }
  return parts;
}

async function translate(source, language) {
  const lines = [];
  for (const line of source.split(/\r?\n/)) {
    const parts = [];
    for (const part of split(line.trim())) {
      const result = await translateSegment(part, language);
      // Keine halb übersetzten Texte: fehlt ein Teil, bleibt alles Polnisch.
      if (result === null) { stats.polish++; return source; }
      parts.push(result);
    }
    lines.push(parts.join(' '));
  }
  return lines.join('\n');
}

// ---------- Produkte ----------
function parseProduct(file) {
  const raw = fs.readFileSync(path.join(directory, file), 'utf8');
  const data = file.toLowerCase().endsWith('.json') ? JSON.parse(raw) : YAML.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('not a product');
  return data;
}

const files = fs.existsSync(directory)
  ? fs.readdirSync(directory).filter(name => /\.(?:yml|yaml|json)$/i.test(name)).sort()
  : [];
const products = [];
for (const file of files) {
  let p;
  try { p = parseProduct(file); }
  catch (error) { console.warn(`Skipping ${file}: ${error.message}`); continue; }
  const images = (Array.isArray(p.images) ? p.images : [])
    .map(item => (typeof item === 'string' ? item : item?.image))
    .filter(item => typeof item === 'string' && item.trim());
  const pl = String(p.description_pl || '').trim();
  const descriptions = { description_pl: pl };
  for (const language of languages) descriptions[`description_${language}`] = await translate(pl, language);
  products.push({
    brand: String(p.brand || ''),
    model: String(p.model || ''),
    year: p.year || null,
    hours: p.hours || null,
    category: p.category || '',
    price: Number(p.price) || 0,
    status: p.status === 'sold' ? 'sold' : 'available',
    visible: p.visible !== false,
    order: Number(p.order) || 100,
    images,
    ...descriptions,
  });
}
products.sort((a, b) => a.order - b.order);
fs.writeFileSync('products.json', JSON.stringify(products, null, 2) + '\n');
fs.writeFileSync(memoryFile, JSON.stringify(used, null, 1) + '\n');
console.log(`Prepared ${products.length} product(s).`);
console.log(`Translations: ${stats.translated} new, ${stats.reused} reused, ${stats.polish} text(s) left in Polish.`);
