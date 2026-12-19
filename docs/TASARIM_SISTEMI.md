# Tasarım sistemi

## İlkeler

- **Her zaman açık tema**, sıcak krem zemin, cam (blur) kartlar.
- **Koyu turkuaz “hero” zemini** yalnızca vurgu bloklarında.
- Her ana bölümün **kendi rengi** vardır; renk hiçbir zaman tek başına bilgi taşımaz (her zaman yazı/ikon da vardır).
- Çocuk dostu: büyük yazı (gövde 17px), kalın başlıklar, 44px+ dokunma alanı, yumuşak animasyonlar.

## Yazı

- Yazı tipi: **Nunito** (Google Fonts) 500–900.
- Arapça: **Amiri** 400/700, `dir="rtl"`, `lang="ar"`, satır yüksekliği 1.9, 26–36px.
- Başlıklar 900, `line-height:1.08`, `letter-spacing:-.01em`. Sayfa başlığı `clamp(32px,5vw,48px)`.

## Renk değişkenleri (`:root`)

| Değişken | Değer | Kullanım |
|---|---|---|
| `--bg` | `#F6F1E7` | Sayfa zemini |
| `--card` | `#FFFFFFC7` | Cam kart |
| `--solid` | `#FFFFFF` | Düz beyaz |
| `--ink` | `#10302D` | Ana yazı |
| `--muted` | `#4D625F` | İkincil yazı |
| `--line` | `#E6E0D3` | Çizgiler |
| `--teal` / `--tealbg` | `#0E7A70` / `#DDF1EC` | Ana renk |
| `--sun` | `#FFB627` | Vurgu, yıldız, ana düğme |
| `--coral` / `--coralbg` | `#C2412D` / `#FDE6E0` | Uyarı |
| `--ilk` / `--ilkbg` | `#17824F` / `#E0F4E8` | İlk sünnet |
| `--farz` / `--farzbg` | `#1C5FB0` / `#E1ECFB` | Farz |
| `--son` / `--sonbg` | `#6E45B5` / `#EEE6FA` | Son sünnet |
| `--vitir` / `--vitirbg` | `#9A5600` / `#FFEFD2` | Vitir |

**Hero zemini:**
```css
background: radial-gradient(70% 90% at 0% 0%, #1C7A6F, transparent 60%),
            radial-gradient(50% 70% at 60% 120%, #FFB62740, transparent 70%),
            #082E2B;
color: #fff;
```
Kullanıldığı yerler: ana sayfa karşılama, günün duası, abdest başlığı ve bilgi kartları, 40 rekât, ezber ilerlemen, yarışma kartı, seviye kartı, haftalık tablo. Hero üstünde ikincil yazı `#9FD3CB` / `#CFEAE5`.

**Sayfa zemini:** `body::before` üzerinde yavaş hareket eden 5 radyal ışık (turkuaz, sarı, mavi) + `body::after` nokta dokusu.

## Bölüm renkleri

| Bölüm | Renk |
|---|---|
| Ana sayfa | `#F59E0B` |
| Abdest | `#0EA5E9` |
| Namaz | `#10B981` |
| Dualar | `#8B5CF6` |
| Yarışma | `#F97316` |
| İlerlemem | `#EC4899` |

## Dua ikonları ve renkleri (`DIC`)

Eûzü kalkan `#0E7A70` • Sübhaneke ışıltı `#2563EB` • Fâtiha açık kitap `#7C3AED` • İhlâs merkezli daire `#E11D48` • Kevser dalga `#0891B2` • Tahiyyat el `#16A34A` • Salli kalp `#DB2777` • Bârik hediye `#EA580C` • Rabbenâ âtinâ dünya `#0284C7` • Rabbenağfirlî aile `#4F46E5` • Kunut 1 dua eden eller `#CA8A04` • Kunut 2 hilal `#6D28D9`.

## Bileşenler

- **`.card`** — 26px köşe, cam zemin, blur(16px), yumuşak gölge.
- **`.btn`** — hap düğme; `.sun` (sarı, alt gölgeli “basılabilir”), `.ghost` (açık turkuaz).
- **`.nv` (yan menü düğmesi)** — beyaz, çizgisiz; katmanlı gölge + altında kendi renginde ışık (`0 14px 18px -12px var(--c)`); hover: `translateY(-3px)`, ikon `scale(1.1) rotate(-8deg)`, üstünden ışık süpürmesi; seçili: kendi renginde dikey geçişli dolgu, beyaz yazı.
- **`.sl` (vakit kartı)** — üstte 4:3 fotoğraf, altta saat + “Kıldım” düğmesi; o anki vakit sarı çerçeve.
- **`.du` (dua kartı)** — kendi renginde ikon kutusu, sağ altta soluk büyük ikon filigranı, renkli gölgeli hover.
- **`ring()`** — SVG ilerleme halkası.
- **`toast()`** — alt ortada kısa bildirim.
- **Dua ekranı (`duaPlayer`)** — duanın kendi renginde ikonlu koyu turkuaz başlık, ilerleme halkası; modlar (Hepsini oku / Satır satır / Ezber testi), Arapça–Okunuş göster/gizle; her satır bir kart (numara, Arapça sağda, okunuş altta); satır satır modunda vurgulu satır otomatik ortalanır; ezber testinde satırlar bulanık.
- **Oynatıcı (`.ov`)** — tam ekran, üstte bölümlü ilerleme, solda fotoğraf, sağda adım; `say()` konuşma kartları, `reads()` açılır dua kutuları.

## Hareket

Tüm animasyonlar `@media (prefers-reduced-motion:reduce)` altında kapanır. Kullanılanlar: görünüm girişi (`in`), adım kayması (`sl`), kutlama (`pop`, `fly`), nabız (`pulse`), zemin kayması (`drift`), bildirim (`tst`).

## Görseller (`img/`)

- Abdest: `eller, agiz, burun, yuz, kollar, bas, kulaklar, ense, ayaklar` (.jpg)
- Namaz: `tekbir, kiyam, ruku, dogrul, secde, oturus, selam` (.jpg)
- Vakit gökyüzü: `sky-sabah, sky-ogle, sky-ikindi, sky-aksam, sky-yatsi` (.jpg, 4:5)
- Hepsi aynı karakter (turkuaz uzun kollu tişört, lacivert pantolon) ve aynı manzara (Hollanda kırsalı, kubbeli tek minareli cami).
