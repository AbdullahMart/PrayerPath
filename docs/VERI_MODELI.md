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

## Seri (`streak`)

Bugünden geriye doğru, 5/5 işaretli ardışık gün sayısı. Bugün 5/5 değilse dünden başlar.

## Namaz vakti algoritması (`prayerTimes(Y,M,D)`)

PrayTimes yaklaşımı (Hamid Zarrabi-Zadeh) temel alınmıştır:

1. Jülyen günü, boylam düzeltmeli.
2. Güneş konumu → deklinasyon ve zaman denklemi.
3. Öğle = 12 − zaman denklemi.
4. Açı zamanı: `T = acos((−sin(açı) − sin(dek)·sin(enlem)) / (cos(dek)·cos(enlem))) / 15`.
5. İmsak 18°, güneş/akşam 0.833°, yatsı 17°, ikindi `−acot(1 + tan|enlem − dek|)`.
6. Gece = doğuş − batış; imsak/yatsı bulunamaz veya gecenin açı payından uzunsa açı payı uygulanır.
7. UTC = yerel güneş saati − boylam/15; gösterim `Intl` ile `Europe/Amsterdam`.

`today()` → `{ now, t, cur /*geçen son vakit*/, nx /*sıradaki*/, nxTime, skyNow }`.
