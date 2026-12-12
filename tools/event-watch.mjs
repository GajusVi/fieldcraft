#!/usr/bin/env node
/* FIELDCRAFT event watch: finds upcoming events worth attending for someone in Vilnius moving into
   FDE / deployment-strategist / applied-AI roles, and writes live-events.json for the app's networking assistant.
   Usage: node tools/event-watch.mjs [out.json]   (Node 20+, no dependencies; behind a proxy set NODE_USE_ENV_PROXY=1)
   Sources (tools/event-sources.json): Meetup (Vilnius city search + group iCal feeds), Luma (calendars + city feeds),
   dev.events (Baltic conferences), Fienta (Lithuanian business events), Startup Lithuania, and a list of annual anchors.
   Each event: { id, title, start, end, allDay, city, country, region: local|baltic|europe|online, venue, url, src, org,
   kind, desc, tags, score, why, free, guests, annual?, month? } */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPath = process.argv[2] || 'live-events.json';
const SRC = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/event-sources.json'), 'utf8'));
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const errors = [], stats = {};
const count = (k, n = 1) => { stats[k] = (stats[k] || 0) + n; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const NOW = Date.now(), DAY = 864e5;

async function get(url, { json = true, tries = 3 } = {}) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA, accept: json ? 'application/json' : '*/*' }, signal: AbortSignal.timeout(30000) });
      if (r.status === 404) return null;
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (i + 1)); continue; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return json ? await r.json() : await r.text();
    } catch (e) { if (i === tries - 1) throw e; await sleep(1000 * (i + 1)); }
  }
  throw new Error('gave up');
}
async function pool(list, n, fn) {
  let i = 0; await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => { while (i < list.length) { const k = i++; try { await fn(list[k], k); } catch (e) { /* per-item errors are logged by fn */ } } }));
}
const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", rsquo: '\u2019', lsquo: '\u2018', rdquo: '\u201d', ldquo: '\u201c', ndash: '\u2013', mdash: '\u2014', hellip: '\u2026', euro: '\u20ac' };
const decode = s => String(s || '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&([a-z]+);/gi, (m, k) => ENT[k.toLowerCase()] ?? m);
const strip = h => decode(String(h || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(?:p|div|li|h\d)>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t\u00a0]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

/* ---------- time: local wall time in an IANA zone → UTC ISO ---------- */
function tzOffsetMin(utcMs, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(utcMs)).map(x => [x.type, x.value]));
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - utcMs) / 60000;
}
function zoned(y, mo, d, h, mi, tz) {
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  try { const o1 = tzOffsetMin(guess, tz), t = guess - o1 * 60000, o2 = tzOffsetMin(t, tz); return new Date(guess - o2 * 60000).toISOString(); }
  catch (e) { return new Date(guess).toISOString(); }
}

/* ---------- classification ---------- */
const T_FDE = /forward[- ]?deploy|\bfde\b|deployment strateg|deployed engineer|solutions? engineer|customer engineer/i;
const T_AI = /\b(?:ai|a\.i\.|llms?|genai|gpt|agents?|agentic|rag|machine learning|ml|mlops|claude|openai|anthropic|dirbtin\p{L}* intelekt|di sprendim)\b/iu;
const T_AUTO = /\bn8n\b|automation|automati[sz]|workflow|zapier|make\.com|integration/i;
const T_DATA = /\bdata\b|python|pydata|\bsql\b|analytics|dbt|databricks|snowflake|duomen/iu;
const T_BIZ = /startup|founder|investor|venture|\bvc\b|private equity|\bpe\b|fintech|finance|banking|m&a|\bfund(?:s|ing|raising)?\b|angel invest|business angel|investuot|startuol/iu;
const T_NET = /networking|meetup|drinks|mixer|community|afterwork|coffee|breakfast|hackathon|hack night|demo day/i;
const SPAM = /side hustle|personal brand|english speaking|language exchange|speaking club|gaming|game night|crypto|bitcoin|forex|trading signals|get rich|certification summit|reselling|ebay|amazon fba|mlm|dating|yoga|hike|run club|5k|book club|quiz|party(?! .*hack)|film ?club|craft|knit|wine tasting|astrology/i;
const KNOWN = (SRC.known || []).length ? new RegExp(`\\b(?:${SRC.known.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'i') : null;
const OFFTOPIC = /surg|medic|clinic|dental|pharma|nurs|gastro|culinar|food|restaurant|chef|hotel|horeca|tourism|beauty|cosmetic|fashion|wedding|real estate|nekilnojam|e-?comm|ecom|retail expo|agri|farm|construction|statyb|logistics|veterin|pet\b/i;
const BALTIC = /latvia|estonia|poland|riga|rīga|tallinn|warsaw|warszawa|kaunas/i;
const EUROPE = /united kingdom|london|germany|berlin|munich|netherlands|amsterdam|france|paris|spain|madrid|barcelona|portugal|lisbon|ireland|dublin|sweden|stockholm|denmark|copenhagen|finland|helsinki|norway|oslo|austria|vienna|switzerland|zurich|belgium|brussels|czech|prague|italy|milan|slovenia|ljubljana|croatia|zagreb|serbia|novi sad|belgrade|hungary|budapest|romania|bucharest|bulgaria|sofia|greece|athens|slovakia|bratislava|frankfurt|hamburg|cologne|bologna|rome|turin|scandinavia|nordic|swedish|luxembourg|malta|cyprus|monaco|tbilisi|kyiv|ukraine/i;

function regionOf(e) {
  if (e.online) return 'online';
  const L = `${e.city || ''} ${e.country || ''} ${e.venue || ''}`;
  if (/vilni|kaun|lithuan|lietuv|klaip/i.test(L)) return 'local';
  if (BALTIC.test(L)) return 'baltic';
  if (EUROPE.test(L)) return 'europe';
  return null;
}
function kindOf(e) {
  const t = e.title + ' ' + (e.kindHint || '');
  if (/hackathon|hack night|buildathon|game jam/i.test(t)) return 'hackathon';
  if (e.kindHint === 'conference' || /conference|summit|\bconf\b|forum|festival|congress|expo|fair\b|camp\b|days\b/i.test(t)) return 'conference';
  if (/workshop|hands-on|bootcamp|masterclass|training|seminar/i.test(t)) return 'workshop';
  if (/drinks|mixer|networking|afterwork|breakfast|coffee|party|social/i.test(t)) return 'networking';
  return e.online ? 'online' : 'meetup';
}
function scoreOf(e) {
  const text = `${e.title} ${e.org || ''} ${(e.desc || '').slice(0, 1500)}`, why = [], tags = [];
  let s = 0;
  if (T_FDE.test(text)) { s += 6; tags.push('fde'); why.push('About forward-deployed / deployment work'); }
  if (T_AI.test(text)) { s += 3; tags.push('ai'); if (!tags.includes('fde')) why.push('Applied AI / agents'); }
  if (T_AUTO.test(text)) { s += /\bn8n\b/i.test(text) ? 4 : 2; tags.push(/\bn8n\b/i.test(text) ? 'n8n' : 'automation'); why.push(/\bn8n\b/i.test(text) ? 'n8n community: the company behind your Project 9' : 'Automation and integrations'); }
  if (T_DATA.test(text)) { s += 2; tags.push('data'); if (why.length < 2) why.push('Python / data crowd'); }
  if (T_BIZ.test(text)) { s += 2; tags.push('biz'); why.push(/private equity|\bpe\b|m&a|investor|venture|\bvc\b|\bfund(?:s|ing|raising)?\b|angel invest|business angel|investuot/iu.test(text) ? 'Investors and deal people: your PE background is an asset here' : 'Founders and startup teams'); }
  if (T_NET.test(text)) { s += 1; tags.push('net'); }
  if (e.region === 'local') { s += 3; why.unshift(/kaun/i.test(e.city || '') ? 'In Kaunas' : 'In Vilnius'); }
  if (e.region === 'baltic') s += 0;
  if (e.region === 'europe') s -= tags.includes('fde') ? 0 : 2;
  if (e.region === 'online') s -= 1;
  if (e.kind === 'hackathon') { s += 1; why.push('Hackathon: builds portfolio and FDE-style client work'); }
  if (e.guests >= 50) s += 1;
  if (SPAM.test(e.title)) s -= 8;
  if (OFFTOPIC.test(e.title)) s -= 6;
  if (KNOWN && KNOWN.test(e.title)) { s += 4; why.push('One of the region\'s known tech / startup events'); tags.push('known'); }
  return { score: s, why: [...new Set(why)].slice(0, 3), tags: [...new Set(tags)] };
}
const CC = { lt: 'Lithuania', lv: 'Latvia', ee: 'Estonia', pl: 'Poland', gb: 'United Kingdom', de: 'Germany', nl: 'Netherlands', fi: 'Finland', se: 'Sweden' };
const tidyCity = c => String(c || '').replace(/,\s*([a-z]{2})$/i, (m, k) => CC[k.toLowerCase()] ? ', ' + CC[k.toLowerCase()] : m.toUpperCase());
const keep = e => {
  if (!e.region) return false;
  const topical = e.tags.some(t => t !== 'net');
  if (e.region === 'local') return e.score >= 5 && topical;
  if (e.region === 'online') return e.score >= 6 || (e.tags.includes('n8n') && e.score >= 4);
  if (e.region === 'baltic') return e.score >= 6 || (e.kind === 'conference' && e.tags.some(t => ['ai', 'fde', 'data', 'known'].includes(t)) && e.score >= 3);
  return e.score >= 7 && e.tags.includes('fde') || e.score >= 9;
};

/* ---------- iCal ---------- */
function parseICS(txt) {
  const lines = String(txt || '').replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/), out = [];
  let cur = null;
  const un = v => v.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');
  for (const ln of lines) {
    if (ln === 'BEGIN:VEVENT') { cur = {}; continue; }
    if (ln === 'END:VEVENT') { if (cur) out.push(cur); cur = null; continue; }
    if (!cur) continue;
    const m = ln.match(/^([A-Z-]+)((?:;[^:]*)?):(.*)$/); if (!m) continue;
    const [, k, params, v] = m;
    if (k === 'DTSTART' || k === 'DTEND') {
      const tz = (params.match(/TZID=([^;:]+)/) || [])[1], d = v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/);
      if (!d) continue;
      if (!d[4]) cur[k] = { allDay: true, date: `${d[1]}-${d[2]}-${d[3]}` };
      else cur[k] = { iso: d[7] ? new Date(Date.UTC(+d[1], +d[2] - 1, +d[3], +d[4], +d[5])).toISOString() : zoned(+d[1], +d[2], +d[3], +d[4], +d[5], tz || 'Europe/Vilnius') };
    } else cur[k] = un(v);
  }
  return out;
}
function fromICS(v, base) {
  const st = v.DTSTART || {}, en = v.DTEND || {}, loc = v.LOCATION || '';
  return { title: v.SUMMARY || '', start: st.iso || st.date || '', end: en.iso || en.date || '', allDay: !!st.allDay, venue: loc.split(',')[0].slice(0, 80), city: loc, url: v.URL || '', desc: v.DESCRIPTION || '', online: /online|zoom|teams\.microsoft|google meet|virtual/i.test(loc) || (!loc && /online event|join online|zoom/i.test(v.DESCRIPTION || '')), ...base };
}

/* ---------- sources ---------- */
async function meetupGroups() {
  const out = [];
  await pool(SRC.meetupGroups || [], 3, async g => {
    try {
      const t = await get(`https://www.meetup.com/${g.slug}/events/ical/`, { json: false });
      const evs = t ? parseICS(t) : []; count('meetupGroups'); count('meetupGroupEvents', evs.length);
      for (const v of evs) out.push(fromICS(v, { src: 'meetup', org: g.name, id: 'mu:' + (String(v.UID || '').match(/\d+/) || [hash(v.URL)])[0] }));
      await sleep(400);
    } catch (e) { errors.push(`meetup group ${g.slug}: ${e.message}`); }
  });
  return out;
}
async function meetupFind() {
  const f = SRC.meetupFind; if (!f) return [];
  const out = [];
  for (const q of f.queries || ['']) {
    try {
      const h = await get(`https://www.meetup.com/find/?location=${encodeURIComponent(f.location)}&source=EVENTS&distance=fiftyMiles${q ? '&keywords=' + encodeURIComponent(q) : ''}`, { json: false });
      const m = h && h.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
      if (!m) { errors.push(`meetup find "${q}": no data (layout change?)`); continue; }
      const ap = JSON.parse(m[1])?.props?.pageProps?.__APOLLO_STATE__ || {}, ref = o => (o && o.__ref ? ap[o.__ref] : o) || {};
      const evs = Object.entries(ap).filter(([k]) => k.startsWith('Event:')).map(([, v]) => v);
      count('meetupFind', evs.length);
      for (const e of evs) {
        if (!e.dateTime || !e.title) continue;
        const g = ref(e.group), v = ref(e.venue), online = e.eventType === 'ONLINE';
        out.push({ src: 'meetup', id: 'mu:' + e.id, title: e.title, start: new Date(e.dateTime).toISOString(), end: e.endTime ? new Date(e.endTime).toISOString() : '', venue: online ? 'Online' : (v.name || ''), city: online ? '' : [v.city, v.country].filter(Boolean).join(', '), url: e.eventUrl, org: g.name || '', desc: e.description || '', online, guests: e.rsvps?.totalCount || 0, free: !e.feeSettings });
      }
      await sleep(800);
    } catch (e) { errors.push(`meetup find "${q}": ${e.message}`); }
  }
  return out;
}
const lumaEvent = (it, base) => {
  const ev = it.event || it, geo = ev.geo_address_info || {}, online = ev.location_type === 'online' || /zoom|virtual/i.test(ev.location_type || '');
  return { src: 'luma', id: 'lu:' + ev.api_id, title: ev.name || '', start: ev.start_at, end: ev.end_at || '', venue: online ? 'Online' : (geo.address || geo.sublocality || ''), city: online ? '' : [geo.city, geo.country].filter(Boolean).join(', '), url: ev.url ? `https://luma.com/${ev.url}` : '', online, guests: it.guest_count || 0, free: it.ticket_info ? !!it.ticket_info.is_free : undefined, org: (it.calendar && it.calendar.name && !/^personal$/i.test(it.calendar.name) ? it.calendar.name : '') || (it.hosts || []).map(h => h.name).filter(Boolean).slice(0, 2).join(', '), lumaId: ev.api_id, ...base };
};
async function lumaCalendars() {
  const out = [];
  for (const c of SRC.lumaCalendars || []) {
    try {
      let cursor = '', pages = 0;
      do {
        const d = await get(`https://api.lu.ma/calendar/get-items?calendar_api_id=${c.id}&period=future&pagination_limit=50${cursor ? '&pagination_cursor=' + encodeURIComponent(cursor) : ''}`);
        for (const it of d?.entries || []) out.push(lumaEvent(it, { org: c.name, topic: c.topic }));
        count('lumaCalendar', (d?.entries || []).length);
        cursor = d?.has_more ? d.next_cursor : ''; pages++; await sleep(500);
      } while (cursor && pages < 12);
    } catch (e) { errors.push(`luma calendar ${c.name}: ${e.message}`); }
  }
  return out;
}
async function lumaCities() {
  const out = [];
  for (const c of SRC.lumaCities || []) {
    try {
      const d = await get(`https://api.lu.ma/discover/get-paginated-events?discover_place_api_id=${c.id}&pagination_limit=50`);
      for (const it of d?.entries || []) { const e = lumaEvent(it, { strict: !!c.strict }); if (!e.city) e.city = c.name; out.push(e); }
      count('lumaCity', (d?.entries || []).length); await sleep(500);
    } catch (e) { errors.push(`luma city ${c.name}: ${e.message}`); }
  }
  return out;
}
async function lumaDetails(evs) { // descriptions for the candidates only
  await pool(evs.filter(e => e.lumaId).slice(0, 120), 4, async e => {
    try { const d = await get(`https://api.lu.ma/event/get?api_id=${e.lumaId}`); const txt = d?.description_mirror ? mirrorText(d.description_mirror) : ''; if (txt) e.desc = txt; count('lumaDetails'); await sleep(250); }
    catch (err) { /* description is optional */ }
  });
}
function mirrorText(node) { if (!node) return ''; if (typeof node === 'string') return node; if (node.text) return node.text; return (node.content || []).map(mirrorText).join(node.type === 'paragraph' ? '' : '\n'); }
async function devEvents() {
  const out = [];
  for (const p of SRC.devEvents || []) {
    try {
      const h = await get(`https://dev.events/${p}`, { json: false });
      for (const m of (h || '').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        let d; try { d = JSON.parse(m[1]); } catch (e) { continue; }
        if (!d.startDate || !d.name || d['@type'] === 'BreadcrumbList') continue;
        const loc = Array.isArray(d.location) ? d.location[0] : d.location || {}, addr = loc.address || {}, online = /Online/.test(d.eventAttendanceMode || '') && !addr.addressLocality;
        out.push({ src: 'dev.events', id: 'de:' + hash(d.url || d.name), title: d.name, start: String(d.startDate).slice(0, 10), end: String(d.endDate || '').slice(0, 10), allDay: true, venue: loc.name || '', city: [addr.addressLocality, addr.addressCountry].filter(Boolean).join(', ') || loc.name || '', url: d.url, desc: d.description || '', online, kindHint: 'conference', org: '' });
        count('devEvents');
      }
      await sleep(500);
    } catch (e) { errors.push(`dev.events ${p}: ${e.message}`); }
  }
  return out;
}
const utc = v => { if (!v) return ''; const s = String(v).trim(), d = new Date(/[T]/.test(s) ? s : s.replace(' ', 'T') + 'Z'); return isNaN(d) ? '' : d.toISOString(); };
async function fienta() {
  const out = [];
  for (const c of SRC.fienta?.countries || []) {
    try {
      const d = await get(`https://fienta.com/api/v1/public/events?country=${c}&locale=en`);
      for (const e of d?.events || []) {
        const cats = (e.categories || []).join(' ');
        if (!/business|conference|education|technology|other/i.test(cats)) continue;
        if (e.starts_at_utc && e.ends_at_utc && new Date(utc(e.ends_at_utc)) - new Date(utc(e.starts_at_utc)) > 14 * DAY) continue; // season passes, not events
        out.push({ src: 'fienta', id: 'fi:' + e.id, title: e.title || '', start: utc(e.starts_at_utc), end: utc(e.ends_at_utc), venue: e.venue || (e.address || '').split(',')[0], city: [((e.address || '').match(/vilni\p{L}*|kaun\p{L}*|klaip\p{L}*|šiaul\p{L}*|panev\p{L}*/iu) || [''])[0].replace(/^(Vilni|Kaun|Klaip)\p{L}*/iu, (m, k) => ({ vilni: 'Vilnius', kaun: 'Kaunas', klaip: 'Klaipėda' })[k.toLowerCase()] || m), c === 'LT' ? 'Lithuania' : c].filter(Boolean).join(', '), url: e.url, desc: strip(e.description || '').slice(0, 2000), online: /online/i.test(e.attendance_mode || ''), org: e.organizer_name || '', kindHint: /business|conference/i.test(cats) ? 'conference' : '' });
        count('fienta');
      }
    } catch (e) { errors.push(`fienta ${c}: ${e.message}`); }
  }
  return out;
}
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const ABROAD = new RegExp(`\\b(?:${['Riga', 'Tallinn', 'Warsaw', 'Krakow', 'London', 'Berlin', 'Munich', 'Frankfurt', 'Hamburg', 'Amsterdam', 'Paris', 'Madrid', 'Barcelona', 'Lisbon', 'Dublin', 'Stockholm', 'Copenhagen', 'Helsinki', 'Oslo', 'Vienna', 'Zurich', 'Geneva', 'Brussels', 'Prague', 'Milan', 'Bologna', 'Rome', 'Budapest', 'Bucharest', 'Sofia', 'Athens', 'Luxembourg', 'Malta', 'Kyiv', 'Tbilisi', 'Dubai', 'Singapore', 'Tokyo', 'Seoul', 'New York', 'San Francisco', 'Boston', 'Austin', 'Toronto', 'Scandinavia', 'Nordic', 'Sweden', 'Germany', 'France', 'Italy', 'Spain', 'Portugal', 'Poland', 'Latvia', 'Estonia', 'Finland', 'Denmark', 'Norway', 'Netherlands', 'Belgium', 'Austria', 'Switzerland', 'Japan', 'Korea', 'USA', 'United States', 'Silicon Valley', 'Canada', 'Israel', 'UAE'].join('|')})\\b`);
function slParse(html, title, pub) {
  // the page: <title>, nav, then the event block (title, date line, body) up to "Back to Events List", then a sidebar of other events
  const t = strip(String(html || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<title>[\s\S]*?<\/title>/, ''));
  const end = t.indexOf('Back to Events'); if (end < 0) return null;
  const main = t.slice(0, end), key = title.slice(0, 25), at = main.indexOf(key);
  const block = at >= 0 ? main.slice(at + key.length) : main;
  const D = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})(?:,?\s*(\d{1,2}):(\d\d))?(?:,\s*(\d{1,2}):(\d\d))?(?:\s*[-–]\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})(?:,?\s*(\d{1,2}):(\d\d))?)?/;
  const d = block.slice(0, 200).match(D); if (!d) return null;
  const p = new Date(pub || Date.now()), mo = MON[d[1].toLowerCase()];
  let y = p.getUTCFullYear(); if (mo < p.getUTCMonth() + 1 - 2) y++;
  const body = block.slice(block.indexOf(d[0]) + d[0].length).trim();
  const ymd = (yy, m, dd) => `${yy}-${String(m).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
  let start, endT = '', allDay = false;
  const m2 = d[7] ? MON[d[7].toLowerCase()] : 0, y2 = m2 && m2 < mo ? y + 1 : y;
  if (d[3]) { start = zoned(y, mo, +d[2], +d[3], +d[4], 'Europe/Vilnius'); if (d[5]) endT = zoned(y, mo, +d[2], +d[5], +d[6], 'Europe/Vilnius'); else if (m2) endT = zoned(y2, m2, +d[8], d[9] ? +d[9] : 23, d[9] ? +d[10] : 0, 'Europe/Vilnius'); }
  else { allDay = true; start = ymd(y, mo, +d[2]); if (m2) endT = ymd(y2, m2, +d[8]); }
  const head = body.slice(0, 700), local = /vilni|kaun|rockit|klaip|lietuv/i.test(head), abroad = !local && head.match(ABROAD);
  const online = !abroad && /\bonline\b|webinar|zoom|livestream/i.test(head) && !local;
  return { title, start, end: endT, allDay, multi: !!m2, body, online, city: abroad ? abroad[0] : online ? '' : /kaun/i.test(head) ? 'Kaunas, Lithuania' : 'Vilnius, Lithuania', venue: abroad || online ? '' : (head.match(/\b(?:at|@)\s+(ROCKIT[\w ]{0,20}|[A-Z][\w&.\- ]{2,40}?)(?:[.,!]|\s+in\b)/) || [])[1] || '' };
}
async function startupLithuania() {
  if (!SRC.startupLithuania) return [];
  const out = [];
  try {
    const x = await get('https://www.startuplithuania.com/events/feed/', { json: false });
    const items = [...(x || '').matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => ({ title: strip((m[1].match(/<title>([\s\S]*?)<\/title>/) || [])[1] || ''), link: strip((m[1].match(/<link>([\s\S]*?)<\/link>/) || [])[1] || ''), pub: (m[1].match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] }));
    await pool(items, 2, async it => {
      try {
        const r = slParse(await get(it.link, { json: false }), it.title, it.pub);
        if (!r) { count('startupLithuaniaNoDate'); return; }
        out.push({ src: 'startuplithuania', id: 'sl:' + hash(it.link), title: r.title, start: r.start, end: r.end, allDay: r.allDay, venue: r.venue, city: r.city, online: r.online, url: it.link, desc: r.body.slice(0, 2000), org: 'Startup Lithuania', kindHint: r.multi ? 'conference' : '' });
        count('startupLithuania');
      } catch (e) { errors.push(`startuplithuania ${it.link}: ${e.message}`); }
    });
  } catch (e) { errors.push('startuplithuania feed: ' + e.message); }
  return out;
}

/* ---------- main ---------- */
const t0 = Date.now();
const all = (await Promise.all([meetupFind(), meetupGroups(), lumaCalendars(), lumaCities(), devEvents(), fienta(), startupLithuania()])).flat();
const horizon = e => e.kindHint === 'conference' || e.allDay ? 420 : 200;
let cand = all.filter(e => {
  if (!e.title || !e.start) return false;
  const t = new Date(e.start).getTime(); if (isNaN(t)) return false;
  const endT = e.end ? new Date(e.end).getTime() : t;
  return Math.max(t, endT) > NOW - 6 * 3600e3 && t < NOW + horizon(e) * DAY;
});
for (const e of cand) {
  e.region = regionOf(e); e.kind = kindOf(e);
  if (e.topic === 'n8n' && !/n8n/i.test(e.title)) e.title = e.title + ' (n8n)';
  Object.assign(e, scoreOf(e));
}
// Luma city feeds: before reading descriptions, keep only titles that could matter; strict cities need FDE / AI-deployment in the title
cand = cand.filter(e => !(e.src === 'luma' && e.strict && !(T_FDE.test(e.title) || (T_AI.test(e.title) && /deploy|production|enterprise|customer|field|build/i.test(e.title)))));
await lumaDetails(cand.filter(e => e.src === 'luma' && e.region && e.score >= 2));
for (const e of cand) Object.assign(e, scoreOf(e));

if (process.env.EVW_DEBUG) fs.writeFileSync(process.env.EVW_DEBUG, JSON.stringify(cand.map(e => ({ t: e.title, s: e.score, r: e.region, k: e.kind, src: e.src, c: e.city, d: String(e.start).slice(0, 10), tags: e.tags, kept: keep(e) })), null, 1));
const seen = new Map();
for (const e of cand.filter(keep).sort((a, b) => b.score - a.score)) {
  const k = e.title.toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim().slice(0, 60) + '|' + String(e.start).slice(0, 10);
  if (seen.has(k)) continue;
  seen.set(k, {
    id: e.id, title: e.title.slice(0, 140), start: e.start, end: e.end || '', allDay: !!e.allDay, city: tidyCity(e.city).slice(0, 80), region: e.region, venue: (e.venue || '').slice(0, 80),
    url: e.url, src: e.src, org: (e.org || '').slice(0, 80), kind: e.kind, desc: strip(e.desc || '').slice(0, 700), tags: e.tags, score: e.score, why: e.why,
    free: e.free === undefined ? null : !!e.free, guests: e.guests || 0
  });
}
let events = [...seen.values()];
// annual anchors, unless a live listing already covers them
const norm = s => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^\p{L}\d]+/gu, ' ').trim().split(' ').slice(0, 2).join(' ');
for (const a of SRC.annual || []) {
  if (events.some(e => norm(e.title).startsWith(norm(a.title)))) continue;
  events.push({ id: 'an:' + hash(a.title), title: a.title, start: '', end: '', allDay: true, annual: true, month: a.month, city: a.city, region: /vilni|kaun/i.test(a.city) ? 'local' : /riga|tallinn|warsaw/i.test(a.city) ? 'baltic' : 'europe', venue: '', url: a.url, src: 'annual', org: '', kind: a.kind || 'conference', desc: a.note || '', tags: /invest|equity|m&a/i.test(a.title + a.note) ? ['biz'] : /startup|slush|latitude/i.test(a.title) ? ['biz'] : ['data'], score: 5, why: ['Annual event: usual month shown until dates are announced'], free: null, guests: 0 });
}
events.sort((a, b) => (a.annual - b.annual) || String(a.start).localeCompare(String(b.start)));
events = events.slice(0, 300);
const by = {}; events.forEach(e => { by[e.region] = (by[e.region] || 0) + 1; });
const live = events.filter(e => !e.annual).length;
if (!live && errors.length) { console.error('No live events and source errors: not publishing.', errors.slice(0, 10)); process.exit(1); }
const out = { v: 1, generated: new Date().toISOString(), secs: Math.round((Date.now() - t0) / 1000), stats, errors: errors.slice(0, 40), events };
fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(out));
console.log(`${events.length} events kept (${live} live) in ${out.secs}s`, by, '| errors:', errors.length);
