# Veri modeli

## Statik veri (`index.html` → `veri`)

```js
ABDEST: [{ t, img, k /*kez*/, farz /*bool*/, d /*açıklama*/, tip }]
BOZAN:  [string]
DUA:    { [key]: { t, w /*ne zaman*/, g: 'ayakta'|'oturus'|'vitir', x /*okunuş*/, hide? } }
GROUPS: { ayakta:['Ayaktayken','ilk'], oturus:['Oturuşta','farz'], vitir:['Vitirde','vitir'] }
SEC:    { ilk, farz, son, vitir }            // bölüm adları
VAKIT:  [{ id, ad, saat, s: [[secKey, niyet, rekâtKodları]], total }]
QUIZ:   [{ q, o:[4], a /*doğru index*/, e /*açıklama*/ }]
LEVELS: [[minYıldız, ad]]                  // 0 Yeni başlayan, 5 Meraklı, 12 Çalışkan, 22 Usta, 32 Şampiyon
TABS:   [[hash, menüAdı, kısaAd, ikon, renk]]
```

`DKEYS` = gizli olmayan 12 dua anahtarı. `besmele` yalnızca oynatıcıda kullanılır (`hide:true`).

## Kullanıcı durumu (`localStorage`, anahtar `fnr-v1`)

```js
S = {
  done:  { abdest?: true, '<vakitId>-<bölümIndex>'?: true },   // ör. 'yatsi-3' = vitir
  duas:  { [duaKey]: true|false },
  quiz:  number,                                            // en iyi puan 0..10
  week:  { '<yyyy-m-d pazartesi>': { '<satır>-<sütun>': bool } } // satır 0..4 = Sabah..Yatsı, sütun 0..6 = Pzt..Paz
}
```

Okuma/yazma `try/catch` içindedir; depolama yoksa uygulama yine çalışır.

## Yıldız ve seviye

```
yıldız = (abdest ? 3 : 0) + öğrenilen bölüm (≤13) + ezberlenen dua (≤12) + en iyi yarışma (≤10)
MAX = 38
```

`week` anahtarları ve sütunları **namaz gününe** göredir (bkz. aşağıda `pDate`).

## Namaz günü (`pDate`, `pDay`)

Namaz günü imsakta başlar: saat imsaktan önceyse (gece yarısından sonra bile) bir önceki gün geçerlidir. `pDate(now)` → `{year,month,day}` (Europe/Amsterdam), `pDay(now)` → aynı günün yerel `Date`’i. “Bugün” gereken her yerde (`weekKey()`, `streak()`, ana sayfa işaretleri, `pray`) `new Date()` yerine `pDay()` kullanılır. Kayıt biçimi değişmedi.

## Seri (`streak`)

Bugünkü namaz gününden geriye doğru, 5/5 işaretli ardışık gün sayısı. Bugün 5/5 değilse dünden başlar.

## Resmî vakitler

**Kaynak:** Diyanet’in kamuya açık sayfası `https://namazvakitleri.diyanet.gov.tr/tr-TR/13777` (Nuenen, ilçe no 13777) → “Yıllık Namaz Vakti” tablosu (1 Ocak – 31 Aralık). Kayıt/şifre gerekmez.

**Dosya:** `data/vakitler-<yıl>.json` (elle düzenlenmez; betik üretir)

```js
{
  kaynak: 'Diyanet İşleri Başkanlığı — namazvakitleri.diyanet.gov.tr',
  adres: 'https://namazvakitleri.diyanet.gov.tr/tr-TR/13777',
  yer: 'Nuenen', ilceId: 13777, yil: 2026, saatDilimi: 'Europe/Amsterdam',
  indirildi: '2026-12-19',
  sira: ['imsak','gunes','ogle','ikindi','aksam','yatsi'],
  gunler: { '2026-01-01': ['06:40','08:36','12:46','14:27','16:46','18:29'], ... }  // yerel saat
}
```

**İndirme betiği:** `node scripts/vakit-indir.mjs` (Node 18+, bağımlılık yok). Sayfayı indirir (3 deneme), yıllık tabloyu ayrıştırır ve sıkı doğrular: başlıklar, 365/366 ardışık gün, tek yıl, her gün 6 saat `SS:DD`, vakitler sıralı. Sorun varsa dosyaya dokunmaz ve hata koduyla biter. Vakitler aynıysa dosyayı yeniden yazmaz. Sayfa hangi yılı gösteriyorsa o yılın dosyasını yazar.

**Otomatik güncelleme:** `.github/workflows/vakitleri-guncelle.yml` Ocak’ta her gün, diğer aylarda ayın 1’inde betiği çalıştırır; değişiklik varsa `data/`’yı commit eder ve `yayinla.yml`’yi başlatır.

**Uygulamada:** Açılışta bu yılın dosyası (Aralık’ta gelecek, Ocak’ta geçen yılınki de) `fetch` ile yüklenir (6 sn zaman aşımı), sonra ekran çizilir. Dosyadaki her gün biçim kontrolünden geçer. `prayerTimes(Y,M,D)` önce `RESMI` sözlüğüne bakar; gün yoksa `calcTimes` hesabına düşer. Dönen nesne `resmi: true|false` taşır; ana sayfadaki not buna göre seçilir. Yerel saat → `Date` çevirisi `wall()` ile yapılır (yaz saati geçişleri dahil; yatsı gece yarısını geçerse ertesi güne yazılır). `localStorage` şeması değişmez.

**Neden:** 2026 karşılaştırması (bizim hesap − Diyanet): Aralık’ta öğle −5, ikindi −4, **akşam −7 dk** (Diyanet temkin payı ekliyor, biz eklemiyoruz → “Kıldım mı?” vakitten önce açılıyordu). 21 Haziran’da imsak 03:08 / Diyanet 03:45, yatsı 00:04 / Diyanet 23:24 (≈40 dk fark).

## Yedek hesap algoritması (`calcTimes(Y,M,D)`)

Temkin payı uygulanmaz; Diyanet’e göre öğle/ikindi/akşam birkaç dakika erken, yazın imsak/yatsı ≈40 dk farklı çıkabilir. Yalnızca resmî dosya yoksa kullanılır.

PrayTimes yaklaşımı (Hamid Zarrabi-Zadeh) temel alınmıştır:

1. Jülyen günü, boylam düzeltmeli.
2. Güneş konumu → deklinasyon ve zaman denklemi.
3. Öğle = 12 − zaman denklemi.
4. Açı zamanı: `T = acos((−sin(açı) − sin(dek)·sin(enlem)) / (cos(dek)·cos(enlem))) / 15`.
5. İmsak 18°, güneş/akşam 0.833°, yatsı 17°, ikindi `−acot(1 + tan|enlem − dek|)`.
6. Gece = doğuş − batış; imsak/yatsı bulunamaz veya gecenin açı payından uzunsa açı payı uygulanır.
7. UTC = yerel güneş saati − boylam/15; gösterim `Intl` ile `Europe/Amsterdam`.

`today(now?)` → `{ now, t /*namaz gününün vakitleri*/, cur /*geçen son vakit*/, nx /*sıradaki*/, nxTime, skyNow, late /*gece yarısı geçti, imsak gelmedi*/, newDay /*sonraki imsak*/ }`.
