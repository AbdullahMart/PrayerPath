# CLAUDE.md — Fatih’in Namaz Rehberi

Bu dosya Claude Code’un (VS Code) bu projede nasıl çalışacağını anlatır. Her oturumun başında oku.

## Proje nedir?

10–13 yaş arası, abdest almayı ve namaz kılmayı hiç bilmeyen bir çocuğa (Fatih) **Türk Hanefi mezhebine göre** abdest almayı, beş vakit namazı ve namaz dualarını adım adım öğreten bir web uygulaması.

- Kullanıcı: 10–13 yaş, Türkçe konuşan, Hollanda / Nuenen’de yaşayan bir çocuk.
- Cihaz: tablet, telefon ve bilgisayar (dokunmatik öncelikli).
- Kaynak: Diyanet İşleri Başkanlığı — *Temel Dinî Bilgiler*, *Namaz İlmihali*, *Dinimi Öğreniyorum*.

## Mevcut durum: çalışan prototip

`index.html` tek dosyalık, çalışan bir prototiptir (vanilla HTML + CSS + JS, framework yok, derleme adımı yok). Geliştirme **dokümantasyon odaklıdır**: prototip → sayfa kartı (`docs/SAYFA_KARTLARI.md`) → onay → kod.

Çalıştırmak için: VS Code’da **Live Server** eklentisiyle `index.html`’i aç (veya `npx serve .`). Fotoğraflar `img/` klasöründen göreli yolla yüklenir, bu yüzden dosyayı doğrudan `file://` ile değil bir sunucuyla açmak en iyisidir.

## Dosya yapısı

```
fatih-namaz-rehberi/
├── index.html              # Prototipin tamamı (stil + veri + mantık)
├── img/                    # 16 hareket/abdest fotoğrafı + 5 vakit gökyüzü fotoğrafı
├── data/vakitler-<yıl>.json # Diyanet’in Nuenen yıllık takvimi (betik üretir, elle düzenlenmez)
├── scripts/vakit-indir.mjs # Takvimi indirir ve doğrular: node scripts/vakit-indir.mjs
├── .github/workflows/      # yayinla.yml (GitHub Pages), vakitleri-guncelle.yml (takvim)
├── CLAUDE.md               # Bu dosya
├── README.md               # İnsanlar için kısa tanıtım
└── docs/
    ├── SAYFA_KARTLARI.md   # Her ekranın işlevsel tarifi (kaynak gerçek)
    ├── ICERIK_KURALLARI.md # Hanefi içerik kuralları — DEĞİŞTİRME
    ├── TASARIM_SISTEMI.md  # Renkler, tipografi, bileşenler, efektler
    ├── VERI_MODELI.md      # Veri yapıları, localStorage şeması, algoritmalar
    └── YOL_HARITASI.md     # Sıradaki işler ve açık kararlar
```

## index.html içindeki bölümler

Betik bölümleri `/* ---------- ad ---------- */` yorumlarıyla ayrılmıştır:

| Bölüm | İçerik |
|---|---|
| `simgeler` | `ic()` SVG ikon yardımcısı ve `I` ikon sözlüğü |
| `veri` | `ABDEST`, `BOZAN`, `DUA`, `AR` (Arapça satırlar), `GROUPS`, `SEC`, `VAKIT`, `QUIZ`, `LEVELS`, `TABS` |
| `kayıt` | `S` durum nesnesi, `localStorage` (`fnr-v1`), yıldız/seviye hesabı, `toast()`, `ring()` |
| `yardımcılar` | `sky()` (yedek çizim), `secTag()`, `readLabel()`, `afterLabel()`, `weekKey()` |
| `görünümler` | Namaz vakitleri (`loadResmi`, `prayerTimes` → resmî takvim, yoksa `calcTimes`; namaz günü `pDate`/`pDay`, `today`), `V.ana`, `V.abdest`, `V.namaz`, `vakitView`, `V.dualar`, `V.yarisma`, `V.ilerleme` |
| `kabuk` | `paintChrome()` (yan menü, rozetler, seviye), `route()` (hash yönlendirme) |
| `oynatıcı` | Tam ekran adım oynatıcı: `abdestSteps()`, `namazSteps()`, `duaPlayer()` |
| `tıklamalar` | Tek bir `document` click/change dinleyicisi, `data-act` ile yönlendirme |

## Çalışma kuralları (Claude Code için)

1. **Önce oku, sonra yaz.** Bir ekrana dokunmadan önce `docs/SAYFA_KARTLARI.md`’deki kartını ve `index.html`’deki ilgili `V.*` fonksiyonunu oku.
2. **Sayfa kartı akışı.** Yeni ekran veya büyük değişiklik için önce sayfa kartını yaz/güncelle, kullanıcıya onaylat, sonra kodla.
3. **Dinî içerik kutsaldır.** `docs/ICERIK_KURALLARI.md`’deki metinleri, Arapça metinleri (`AR`), rekât sayılarını, okuma sırasını, dua okunuşlarını **asla kendiliğinden değiştirme, kısaltma veya “iyileştirme”**. Bir hata görürsen değiştirmeden önce kullanıcıya sor.
4. **Hanefi.** Fıkıh ayrıntısı gerekiyorsa Hanefi mezhebini ve Diyanet’i esas al. Başka mezhep bilgisi ekleme.
5. **Çocuk dili.** Arayüz metinleri kısa, sıcak, “sen” diliyle yazılır. Korkutucu veya suçlayıcı dil yok.
6. **Erişilebilirlik.** Gerçek `<button>`/`<a>`, 44px+ dokunma alanı, görünür odak, ikon-tek düğmelerde `aria-label`. `prefers-reduced-motion` kuralı korunmalı.
7. **Tasarım sistemi.** Yeni renk icat etme; `docs/TASARIM_SISTEMI.md`’deki değişkenleri ve bileşenleri kullan.
8. **Kayıt uyumluluğu.** `localStorage` anahtarı `fnr-v1` ve alan adları (`done`, `duas`, `quiz`, `week`) değişirse eski veriyi dönüştüren kod yaz; çocuğun yıldızları kaybolmamalı.
9. **Ses yok (şimdilik).** Tarayıcı TTS’i Arapça okunuşları yanlış telaffuz eder. Gerçek ses kayıtları gelene kadar sesli okuma ekleme.
10. **Vakitler.** Vakitler önce Diyanet’in Nuenen yıllık takviminden (`data/vakitler-<yıl>.json`) alınır; yoksa cihazda hesaplanır. Arayüzdeki “camiinin takvimine uy” notu kaldırılmamalı. Takvim dosyası elle düzenlenmez. Namaz günü imsakta başlar (“bugün” için `new Date()` değil `pDay()` kullan).

## Bilinen eksikler

- **Oturuş fotoğrafı (`img/oturus.jpg`) Hanefi duruşunu doğru göstermiyor**: iki ayak da dik. Doğrusu sol ayak yere yatık ve üstüne oturulur, sağ ayak dik, parmaklar kıbleye bakar. Metin doğrudur; fotoğraf değiştirilecek.
- **Ense fotoğrafı:** Elin içiyle mesh ediyor; doğrusu elin dışıyla. Metin doğrudur.
- Telefon görünümü (`max-width: 880px`, alt sekme çubuğu) ayrıntılı test edilmedi.
- İlerleme yalnızca o cihazın tarayıcısında saklanır.

## Bilinçli tercihler

- Uygulama **her zaman açık tema** kullanır (`color-scheme: light !important`). Koyu mod kullanıcı isteğiyle kaldırıldı.
- Koyu turkuaz “hero” zemini yalnızca vurgu bloklarında kullanılır; yan menü açıktır.
- Yan menüde seçili düğme **kendi rengiyle dolar**, diğerleri beyaz “yüzen” düğmelerdir.
