// fetch-version-history.mjs — El historial de versiones de cada app, desde la App Store.
//
// PETICIÓN DE JUAN (28-11-2026): «que haya un registro de todas las versiones
// subidas y los arreglos que contenía cada una». La API pública de iTunes solo
// da la ÚLTIMA versión; la página pública de cada app (apps.apple.com) lleva
// el historial completo incrustado en su JSON (`TitledParagraph`: número de
// versión, fecha y notas). Este script lo extrae en castellano (tienda de
// España) y en inglés (tienda de EE. UU.) y escribe src/data/versions.json:
//
//   { "<slug>": { "es": [{version, date, notes}], "en": [...] }, … }
//
// Igual que fetch-store-meta: sin red, o si Apple cambia la página, NO se
// borra nada; se conserva lo anterior y se avisa. `npm run store` lo ejecuta.

import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { apps } from "../src/data/apps.js";

const OUT = resolve("src/data/versions.json");
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";
const STORES = { es: "es", en: "us" };

const previous = existsSync(OUT) ? JSON.parse(await readFile(OUT, "utf8")) : {};

function extract(html) {
  const found = [];
  const walk = (o) => {
    if (Array.isArray(o)) { o.forEach(walk); return; }
    if (o && typeof o === "object") {
      if (o.$kind === "TitledParagraph" && o.primarySubtitle) found.push(o);
      Object.values(o).forEach(walk);
    }
  };
  for (const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) {
    if (!m[1].includes("TitledParagraph")) continue;
    try { walk(JSON.parse(m[1].trim())); } catch { /* otro script */ }
  }
  const byVersion = new Map();
  for (const f of found) {
    const version = String(f.primarySubtitle).replace(/^[^\d]*/, "").trim();   // «Versión 2.0» → «2.0»
    if (!/^\d+(\.\d+)*$/.test(version)) continue;
    const t = Date.parse(f.secondarySubtitle || "");
    const entry = {
      version,
      date: Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : null,
      notes: String(f.text || "").replace(/\r/g, "").trim(),
    };
    const prev = byVersion.get(version);
    if (!prev || (!prev.notes && entry.notes)) byVersion.set(version, entry);
  }
  const cmp = (a, b) => {
    const pa = a.version.split(".").map(Number), pb = b.version.split(".").map(Number);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      const d = (pb[i] || 0) - (pa[i] || 0);
      if (d) return d;
    }
    return 0;
  };
  return [...byVersion.values()].sort(cmp);                 // la más nueva primero
}

/// Plan B (apps de una sola versión, o si la página cambia): la API de iTunes
/// da la versión actual con sus notas y la fecha del primer lanzamiento.
async function fromLookup(appleId, country) {
  const r = await fetch(`https://itunes.apple.com/lookup?id=${appleId}&country=${country}`);
  if (!r.ok) throw new Error(`lookup HTTP ${r.status}`);
  const a = (await r.json()).results?.[0];
  if (!a) throw new Error("la app no está en la tienda");
  const list = [{ version: a.version, date: (a.currentVersionReleaseDate || "").slice(0, 10) || null, notes: String(a.releaseNotes || "").trim() }];
  const first = (a.releaseDate || "").slice(0, 10);
  if (first && first !== list[0].date && a.version !== "1.0") list.push({ version: "1.0", date: first, notes: "" });
  return list;
}

const out = { ...previous };
for (const app of apps.filter((a) => a.appleId)) {
  out[app.slug] = out[app.slug] || {};
  for (const [lang, country] of Object.entries(STORES)) {
    try {
      const res = await fetch(`https://apps.apple.com/${country}/app/id${app.appleId}`, {
        headers: { "user-agent": UA, "accept-language": lang === "es" ? "es-ES" : "en-US" },
        redirect: "follow",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      let list = extract(await res.text());
      if (!list.length) list = await fromLookup(app.appleId, country);
      out[app.slug][lang] = list;
      console.log(`✓ ${app.slug} [${lang}]: ${list.length} versiones (última ${list[0].version}, ${list[0].date})`);
    } catch (err) {
      console.warn(`  ! ${app.slug} [${lang}]: ${err.message}. Se conserva lo anterior.`);
    }
  }
}
// Solo las apps que siguen en el catálogo (una app retirada sale del historial).
for (const slug of Object.keys(out)) if (!apps.some((a) => a.slug === slug)) delete out[slug];
await writeFile(OUT, JSON.stringify(out, null, 2) + "\n");
console.log(`versions.json actualizado (${Object.keys(out).length} apps).`);
