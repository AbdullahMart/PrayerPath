# Yol haritası

## Hemen

- [ ] **Oturuş fotoğrafı:** Hanefi duruşu (sol ayak yatık ve üstüne oturulur, sağ ayak dik) doğru gösteren yeni `img/oturus.jpg`. Öneri: Fatih’in gerçek fotoğrafı veya arkadan çapraz açılı üretim.
- [ ] **Ense fotoğrafı:** Elin dış yüzüyle mesh eden yeni `img/ense.jpg`.
- [ ] **Telefon görünümü testi:** 360–430px genişlikte tüm ekranlar ve oynatıcı.
- [ ] **Fatih’le kullanıcı testi:** 10 dakika serbest kullanım, takıldığı yerleri not et.
- [x] **Resmî vakitler:** Diyanet’in Nuenen yıllık takvimi → `data/vakitler-<yıl>.json`; hesap yedek. Ayrıntı: `VERI_MODELI.md` → “Resmî vakitler”.
- [x] **Yayın:** GitHub Pages (`yayinla.yml`).
- [ ] **Her yıl Ocak:** `vakitleri-guncelle.yml` yeni yılı kendiliğinden indirir. Ocak ortasında `data/vakitler-<yeni yıl>.json` oluşmuş mu kontrol et; oluşmadıysa Actions’tan elle çalıştır (GitHub, 60 gün hareketsiz repolarda zamanlanmış iş akışlarını durdurur).
- [ ] **Erişilebilirlik:** “Kıldım” düğmesi (42px) ve haftalık tablo kutuları (34px) 44px’e; tam ekran oynatıcıda odak tuzağı ve kapanınca odağın doğru yere dönmesi.

## Sonra (sürüm 2)

- [ ] **Ses:** Öğretmen/aile tarafından okunmuş dua kayıtları (MP3), satır satır senkron.
- [ ] **Kod yapısı:** `index.html` → `css/`, `js/data.js`, `js/views/*.js`, `js/player.js` (davranış aynı kalarak).
- [ ] **Resmî vakitler için Awqat Salah API:** Diyanet’in resmî API’si (form + kullanıcı hesabı gerekir). Gerekirse indirme betiğinin kaynağı olarak.
- [ ] **Cihazlar arası ilerleme:** Basit bir arka uç veya dışa/içe aktarma.
- [ ] **PWA:** Ana ekrana ekleme, çevrimdışı çalışma.
- [ ] **Ebeveyn paneli:** Haftalık özet, seri, ezber durumu.

## Açık kararlar

- Koyu mod tamamen mi kaldırılsın, ayarlarda seçenek mi olsun? (Şu an: kaldırıldı.)
- Çocuğun adı sabit mi (“Fatih”), yoksa ilk açılışta mı sorulsun?
- Bildirimler (vakit hatırlatması) istenecek mi?
