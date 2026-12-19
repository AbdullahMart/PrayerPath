# Sayfa kartları

Her ekranın amacı, içeriği, davranışı ve kabul kriterleri. Kod bu kartlara göre yazılır; değişiklik önce burada yapılır ve onaylanır.

Yönlendirme `location.hash` ile yapılır: `#ana`, `#abdest`, `#namaz`, `#sabah|#ogle|#ikindi|#aksam|#yatsi`, `#dualar`, `#yarisma`, `#ilerleme`. Bilinmeyen hash → `#ana`.

---

## 0. Uygulama kabuğu

**Amaç:** Her ekranda tutarlı gezinme ve ilerleme görünürlüğü.

- **Yan menü (≥ 881px):** Logo (sarı, eğik ikon kutusu) • “MENÜ” etiketi • 6 düğme • altta seviye kartı (tıklanınca `#ilerleme`).
  - Düğmeler: Ana sayfa (sarı `#F59E0B`), Abdest (mavi `#0EA5E9`), Namaz (yeşil `#10B981`), Dualar (mor `#8B5CF6`), Yarışma (turuncu `#F97316`), İlerlemem (pembe `#EC4899`).
  - Her düğmede renkli ikon kutusu ve ilerleme rozeti: Abdest `0/1` (bitince yeşil ✓), Namaz `x/13`, Dualar `x/12`, Yarışma `en iyi/10`, İlerlemem `yıldız★`.
  - Seçili değil: beyaz, kabarık, altında kendi renginde yumuşak ışık. Hover: yukarı kalkar, ikon büyüyüp eğilir, üstünden ışık geçer. Tıklama: basılır.
  - Seçili: kendi rengiyle dolar, yazı beyaz, ikon kutusu yarı saydam beyaz.
- **Alt sekme çubuğu (≤ 880px):** 6 sekme, yüzen cam kart.
- **Üst çubuk:** Sayfa adı, seviye hapı, yıldız sayacı.
- **Bildirim (toast):** Yıldız kazanılınca “+N yıldız”.

**Kabul:** Seçili sekme her zaman doğru; rozetler durum değişince anında güncellenir.

---

## 1. Ana sayfa (`#ana`)

1. **Karşılama alanı (koyu turkuaz):** Tarih + “Nuenen” • “Selam Fatih! Bugün ne öğreniyoruz?” • seviye halkası • “Başla/Devam et: <sıradaki adım>” düğmesi.
   - Sağda **Sıradaki namaz** kartı: o anki vaktin gökyüzü fotoğrafı, “SIRADAKİ”, namaz adı, saati, canlı geri sayım (“23 dk kaldı”). 20 sn’de bir güncellenir; vakit geçince ekran yenilenir.
2. **Bugünkü vakitler:** 6 kart (Sabah/imsak, Güneş, Öğle, İkindi, Akşam, Yatsı). Kartın üstünde vaktin fotoğrafı, altında ad, saat ve düğme.
   - Vakti girmemiş namaz: kilitli “Henüz değil”. Girmiş: “Kıldım mı?” → işaretlenince yeşil “Kıldım”.
   - Güneş kartında düğme yok: “Sabah namazının son vakti”.
   - O anki vakit sarı çerçeve + “Şimdi” etiketi.
   - Üstte iki gösterge: “x / 5 bugün kılınan” (halka) ve “N gün seri”.
   - **Vakit kaynağı:** Önce `data/vakitler-<yıl>.json` dosyasındaki Diyanet’in Nuenen takvimi kullanılır. O gün dosyada yoksa (dosya yok, yeni yıl henüz indirilmemiş, dosya açılamadı) cihazdaki hesap yedek olarak devreye girer.
   - Not (resmî takvim varken): “Diyanet İşleri Başkanlığı’nın Nuenen takvimi. Camiinin takvimiyle fark varsa camiinin takvimine uy.”
   - Not (yedek hesapta): “Nuenen için hesaplanmış yaklaşık vakitler (Diyanet açıları). Camiinin takvimiyle birkaç dakika fark olabilir; fark varsa camiinin takvimine uy.”
   - **Namaz günü imsakta başlar.** Gece yarısından imsaka kadar bir önceki günün vakitleri gösterilir ve “Kıldım” işaretleri önceki günün sütununa yazılır. (Yazın Nuenen’de yatsı yaklaşık 9 Haziran – 20 Temmuz arası gece yarısını geçer.) Bu aralıkta alt başlık: “Gece yarısı geçti ama yeni namaz günü imsakla (HH:MM) başlar”.
3. **Öğrenme yolu:** 4 kart (Abdest, Namaz, Dualar, Yarışma), fotoğraf, ilerleme çubuğu, “Sıradaki” etiketi.
4. **Günün duası (koyu turkuaz):** Güne göre dönen dua, ilk cümlesi, “Çalış” düğmesi.

**Kabul:** 5/5 olunca “Bugün 5 vakit tamam! Maşallah” bildirimi; işaretler İlerlemem’deki haftalık tabloyla aynı veriyi kullanır. Yatsı gece yarısından sonra girse bile imsaktan önce işaretlenebilir ve aynı namaz gününe sayılır.

---

## 2. Abdest (`#abdest`)

- Koyu turkuaz başlık: “Nasıl abdest alırım?”, “Adım adım başlat” (3 yıldız), sayaçlar 9 adım / 4 farz / ~3 dakika.
- 9 fotoğraflı adım kartı (numara, farz etiketi, damla sayısı = kaç kez). Karta tıklayınca oynatıcı o adımdan açılır.
- İki koyu kart: “Abdesti bozan bazı durumlar” (6 etiket) ve “Suyu israf etme”.

**Abdest oynatıcısı:** Niyet + Besmele → 9 adım (fotoğraf, açıklama, damlalar, farz etiketi, ipucu) → kutlama. Bitince `S.done.abdest = true` (+3 yıldız).

---

## 3. Namaz (`#namaz`) ve vakit sayfası (`#<vakit>`)

- **Namaz:** 5 vakit kartı (fotoğraf, rekât rozetleri, “x / n bölüm öğrenildi”), “40 rekât her gün” kartı, “Namaza hazırlan” 4 adım.
- **Vakit sayfası:** Fotoğraf + başlık + toplam rekât • “Bu sırayla kıl” yol haritası • bölüm kartları (her rekâtın okuması ve sonrasında ne yapılacağı) • “Adım adım kıl” düğmesi • özel notlar (ikindi/yatsı ilk sünneti, vitir 3. rekât, sûre notu).

**Namaz oynatıcısı (`namazSteps`):** Niyet → (1. rekâtta Tekbir) → Kıyam (okunacaklar açılır kutularda) → [Vitir 3: Kunut] → Rükû → Doğrul → 1. secde → Otur → 2. secde → [Oturuş: Tahiyyat / Tahiyyat+Salli+Bârik] → … → Son oturuş (Tahiyyat, Salli, Bârik, Rabbenâ âtinâ, Rabbenağfirlî) → Selam (sağa, sola) → kutlama + “Sıradakine geç”. Bitince `S.done['<vakit>-<i>'] = true` (+1 yıldız).

---

## 4. Dualar (`#dualar`)

- Koyu turkuaz “Ezber ilerlemen”: halka + grup çubukları (Ayaktayken 5, Oturuşta 5, Vitirde 2).
- 12 kart: her birinin kendi rengi ve ikonu (bkz. `TASARIM_SISTEMI.md`), satır sayısı, “Ezberle →”; ezberlenen yeşil ✓.
- **Dua ekranı:** Koyu turkuaz başlık (duanın renkli ikonu, ne zaman okunduğu, satır sayısı, ilerleme halkası) • modlar “Hepsini oku” / “Satır satır” (vurgulu satır, önceki/sonraki) / “Ezber testi” (bulanık satırlar, dokununca açılır) • görünüm seçici “Arapça + Okunuş” (varsayılan) / “Arapça” / “Okunuş” • her satır kartında **Arapça** (sağdan sola) ve altında **Türkçe okunuş** • “Ezberledim” (+1 yıldız).
- Namaz oynatıcısındaki açılır dua kutularında da Arapça metin okunuşun üstünde gösterilir.

---

## 5. Yarışma (`#yarisma`)

Koyu turkuaz kart, 10 soru, A/B/C/D şıkları, anında doğru/yanlış + açıklama, sonuç ekranı. En iyi puan = yıldız.

---

## 6. İlerlemem (`#ilerleme`)

- Koyu turkuaz seviye kartı (halka, seviye adı, 5 seviye hapı).
- 9 rozet (kilitli/açık).
- “Bu hafta kıldıklarım”: 5 vakit × 7 gün işaret tablosu (koyu turkuaz).
- “İlerlememi sıfırla” (iki aşamalı onay).
