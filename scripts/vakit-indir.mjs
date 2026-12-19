#!/usr/bin/env node
/*
 * Diyanet’in Nuenen için yıllık namaz vakitlerini indirir ve data/vakitler-<yıl>.json dosyasına yazar.
 *
 * Kullanım:  node scripts/vakit-indir.mjs        (Node 18+, bağımlılık yok)
 *
 * Kaynak: namazvakitleri.diyanet.gov.tr → “Yıllık Namaz Vakti” tablosu (1 Ocak – 31 Aralık).
 * Sayfa hangi yılı gösteriyorsa o yılın dosyası yazılır (Ocak başında yeni yıl yayımlanır).
 * Veri sıkı doğrulanır; bir sorun varsa dosyaya dokunulmaz ve betik hata koduyla biter.
 * Vakitler değişmemişse dosya yeniden yazılmaz (gereksiz commit olmasın diye).
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ILCE_ID = 13777;
const YER = 'Nuenen';
const ADRES = `https://namazvakitleri.diyanet.gov.tr/tr-TR/${ILCE_ID}`;
const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AYLAR = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık'];
const SIRA = ['imsak', 'gunes', 'ogle', 'ikindi', 'aksam', 'yatsi'];
const BASLIKLAR = ['miladi tarih', 'hicri tarih', 'imsak', 'güneş', 'öğle', 'ikindi', 'akşam', 'yatsı'];

const decode = s => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
const cells = (html, tag) => [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))]
  .map(m => decode(m[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim());
const dk = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const pad = n => String(n).padStart(2, '0');
const artikYil = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

function hata(msg) {
  console.error(`HATA: ${msg}\nDosyaya dokunulmadı.`);
  process.exit(1);
}

async function sayfayiIndir() {
  let son;
  for (let deneme = 1; deneme <= 3; deneme++) {
    try {
      const res = await fetch(ADRES, {
        headers: { 'User-Agent': 'Mozilla/5.0 (vakit-indir)', 'Accept-Language': 'tr-TR,tr;q=0.9' },
        signal: AbortSignal.timeout(30_000),
      });
      if (res.ok) return await res.text();
      son = `HTTP ${res.status}`;
    } catch (e) {
      son = e.message;
    }
    if (deneme < 3) await new Promise(r => setTimeout(r, 5_000 * deneme));
  }
  hata(`Sayfa indirilemedi (${ADRES}): ${son}`);
}

function ayristir(html) {
  const bas = html.indexOf('table-caption-yearly');
  if (bas < 0) hata('Yıllık tablo bulunamadı; sayfanın yapısı değişmiş olabilir.');
  const tablo = html.slice(bas, html.indexOf('</table>', bas));

  const baslik = cells(tablo, 'th').map(s => s.toLocaleLowerCase('tr'));
  if (BASLIKLAR.some((b, i) => baslik[i] !== b)) hata(`Tablo başlıkları beklenenden farklı: ${baslik.join(', ')}`);

  const satirlar = [...tablo.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(m => cells(m[1], 'td')).filter(r => r.length);
  const gunler = {};
  let yil = null, onceki = null;

  for (const r of satirlar) {
    const satir = r.join(' | ');
    if (r.length !== 8) hata(`Beklenmeyen satır: ${satir}`);

    const m = r[0].toLocaleLowerCase('tr').match(/^(\d{1,2}) (\S+) (\d{4})/);
    const ay = m ? AYLAR.indexOf(m[2]) : -1;
    if (ay < 0) hata(`Tarih okunamadı: ${r[0]}`);
    const gun = +m[1], y = +m[3];
    yil ??= y;
    if (y !== yil) hata(`Tabloda birden fazla yıl var: ${yil} ve ${y}`);

    const tarih = new Date(Date.UTC(y, ay, gun));
    if (tarih.getUTCDate() !== gun) hata(`Geçersiz tarih: ${r[0]}`);
    if (onceki && tarih - onceki !== 864e5) hata(`Tarihler ardışık değil: ${r[0]}`);
    onceki = tarih;

    const t = r.slice(2);
    if (!t.every(s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s))) hata(`Saat biçimi hatalı: ${satir}`);
    for (let k = 1; k < 5; k++) if (dk(t[k]) <= dk(t[k - 1])) hata(`Vakitler sırasız: ${satir}`);
    // yatsı akşamdan sonra olmalı; yalnızca gece yarısını geçerse imsaktan küçük olabilir
    if (!(dk(t[5]) > dk(t[4]) || dk(t[5]) < dk(t[0]))) hata(`Yatsı sırasız: ${satir}`);

    gunler[`${y}-${pad(ay + 1)}-${pad(gun)}`] = t;
  }

  const n = Object.keys(gunler).length, beklenen = artikYil(yil) ? 366 : 365;
  if (n !== beklenen) hata(`${yil} için ${beklenen} gün bekleniyordu, ${n} gün bulundu.`);
  if (!gunler[`${yil}-01-01`] || !gunler[`${yil}-12-31`]) hata('Tablo 1 Ocak – 31 Aralık aralığını kapsamıyor.');
  return { yil, gunler };
}

function jsonMetni(yil, gunler) {
  const ust = {
    kaynak: 'Diyanet İşleri Başkanlığı — namazvakitleri.diyanet.gov.tr',
    adres: ADRES,
    yer: YER,
    ilceId: ILCE_ID,
    yil,
    saatDilimi: 'Europe/Amsterdam',
    indirildi: new Date().toISOString().slice(0, 10),
    sira: SIRA,
  };
  const ustSatirlar = Object.entries(ust).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
  const gunSatirlari = Object.entries(gunler).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  return `{\n${ustSatirlar.join('\n')}\n  "gunler": {\n${gunSatirlari.join(',\n')}\n  }\n}\n`;
}

const html = await sayfayiIndir();
const { yil, gunler } = ayristir(html);
const dosya = path.join(KOK, 'data', `vakitler-${yil}.json`);

try {
  const eski = JSON.parse(await readFile(dosya, 'utf8'));
  if (JSON.stringify(eski.gunler) === JSON.stringify(gunler)) {
    console.log(`Değişiklik yok: ${path.relative(KOK, dosya)} güncel (${Object.keys(gunler).length} gün).`);
    process.exit(0);
  }
} catch { /* dosya yok veya okunamadı: yeniden yazılacak */ }

await mkdir(path.dirname(dosya), { recursive: true });
await writeFile(`${dosya}.tmp`, jsonMetni(yil, gunler), 'utf8');
await rename(`${dosya}.tmp`, dosya);

const deger = SIRA.map((_, i) => Object.values(gunler).map(t => t[i]).sort());
console.log(`Yazıldı: ${path.relative(KOK, dosya)} — ${YER} ${yil}, ${Object.keys(gunler).length} gün`);
console.log(`  imsak  ${deger[0][0]} – ${deger[0].at(-1)}`);
console.log(`  yatsı  ${deger[5][0]} – ${deger[5].at(-1)}`);
