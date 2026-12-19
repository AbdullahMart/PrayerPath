# Fatih’in Namaz Rehberi

10–13 yaş arası çocuklar için, **Türk Hanefi mezhebine göre** adım adım abdest ve namaz öğreten web uygulaması (prototip).

## Özellikler

- **Ana sayfa:** Selamlama, seviye, sıradaki namaza canlı geri sayım (Nuenen için hesaplanmış vakitler), bugünkü vakit kartları ve “Kıldım” işareti, günlük seri, öğrenme yolu, günün duası.
- **Abdest:** 9 adım, fotoğraflı tam ekran rehber, abdesti bozan durumlar.
- **Namaz:** 5 vakit, bölüm bölüm (ilk sünnet, farz, son sünnet, vitir) ve rekât rekât kıldıran oynatıcı.
- **Dualar:** 12 dua ve sûre; “Hepsini oku”, “Satır satır” ve “Ezber testi” modları.
- **Yarışma:** 10 soruluk bilgi yarışması.
- **İlerlemem:** Seviye, rozetler, haftalık namaz takip tablosu.

## Çalıştırma

1. Klasörü VS Code’da aç.
2. **Live Server** eklentisiyle `index.html` → “Open with Live Server”.
   Alternatif: terminalde `npx serve .`

Derleme adımı ve bağımlılık yoktur.

## Dokümantasyon

- `CLAUDE.md` — Claude Code için çalışma kuralları
- `docs/SAYFA_KARTLARI.md` — ekranların işlevsel tarifi
- `docs/ICERIK_KURALLARI.md` — dinî içerik (değiştirilmez)
- `docs/TASARIM_SISTEMI.md` — renkler, bileşenler, efektler
- `docs/VERI_MODELI.md` — veri yapıları ve algoritmalar
- `docs/YOL_HARITASI.md` — sıradaki işler

## Kaynak

Diyanet İşleri Başkanlığı: *Temel Dinî Bilgiler*, *Namaz İlmihali*, *Dinimi Öğreniyorum*.
