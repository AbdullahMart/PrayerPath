# İçerik kuralları (Hanefi — değiştirilmez)

Bu dosyadaki bilgiler dinî içeriktir. Claude Code bunları **kendiliğinden değiştirmez, kısaltmaz, yeniden yazmaz**. Şüphe varsa kullanıcıya sorulur. Kaynak: Diyanet İşleri Başkanlığı.

## Abdest

| # | Adım | Kez | Farz | Metin |
|---|---|---|---|---|
| 0 | Niyet + Besmele | – | – | Allah rızası için abdest almaya niyet et; Bismillâhirrahmânirrahîm. |
| 1 | Eller | 3 | – | Ellerini bileklerine kadar yıka. |
| 2 | Ağız | 3 | – | Ağzına sağ elinle su al, çalkala ve tükür. |
| 3 | Burun | 3 | – | Burnuna su çek, sol elinle temizle. |
| 4 | Yüz | 3 | ✓ | Alnından çenene, iki kulağın arasına kadar yıka. |
| 5 | Kollar | 3 | ✓ | Sağ, sonra sol kolunu dirseklerinle birlikte yıka. |
| 6 | Baş | 1 | ✓ | Islak elinle başının en az dörtte birini mesh et. |
| 7 | Kulaklar | 1 | – | Islak parmaklarınla kulaklarının içini ve dışını mesh et. |
| 8 | Ense | 1 | – | Islak ellerinin dışıyla enseni mesh et. |
| 9 | Ayaklar | 3 | ✓ | Sağ, sonra sol ayağını bilekler ve parmak araları dahil yıka. |

- Bir kez yıkamak / mesh etmek **farz**, üç kez yıkamak **sünnet**; ense mesh etmek farz değildir.
- Abdesti bozan bazı durumlar: tuvalete gitmek, gaz çıkarmak, derin uyku, ağız dolusu kusmak, bayılmak, vücuttan çıkıp akan kan.

## Beş vakit — rekât tablosu

| Vakit | İlk sünnet | Farz | Son sünnet | Vitir | Toplam |
|---|---|---|---|---|---|
| Sabah | 2 | 2 | – | – | 4 |
| Öğle | 4 | 4 | 2 | – | 10 |
| İkindi | 4 | 4 | – | – | 8 |
| Akşam | – | 3 | 2 | – | 5 |
| Yatsı | 4 | 4 | 2 | 3 | 13 |

Günlük 40 rekât: 20 sünnet • 17 farz • 3 vitir (Hanefi’de **vacip**).

## Rekât kodları (`VAKIT[].s[][2]`)

Her bölüm boşlukla ayrılmış rekât kodlarıdır; ilk harf **okuma**, ikinci harf **sonra**:

- Okuma: `S` = Sübhaneke, Eûzü-Besmele, Fâtiha + sûre • `B` = Besmele, Fâtiha + sûre • `F` = Besmele, Fâtiha (sûre yok) • `K` = Besmele, Fâtiha + sûre, tekbir ve Kunut
- Sonra: `k` = ayağa kalk • `t` = Tahiyyat, ayağa kalk • `s` = Tahiyyat, Salli, Bârik, kalk • `e` = son oturuş ve selam

| Bölüm | Kod |
|---|---|
| Sabah ilk sünnet / farz | `Sk Be` |
| Öğle ilk sünnet | `Sk Bt Bk Be` |
| Öğle farz, İkindi farz, Yatsı farz | `Sk Bt Fk Fe` |
| Öğle son sünnet, Akşam son sünnet, Yatsı son sünnet | `Sk Be` |
| İkindi ilk sünnet, Yatsı ilk sünnet | `Sk Bs Sk Be` |
| Akşam farz | `Sk Bt Fe` |
| Vitir | `Sk Bt Ke` |

Özel kurallar:
- Farzın 3. ve 4. rekâtında Fâtiha’dan sonra sûre okunmaz.
- İkindi ve yatsının ilk sünnetinde 2. rekât oturuşunda Salli ve Bârik de okunur; 3. rekâta Sübhaneke ile başlanır.
- Vitir 3. rekât: sûreden sonra “Allahu Ekber” denerek eller kaldırılır, yeniden bağlanır; Kunut duaları okunur, sonra rükûya gidilir.
- Her bölüm için ayrı niyet edilir, bölüm sonunda selam verilir.
- Niyet kalıbı: “Niyet ettim Allah rızası için … kılmaya.”

## Hareketler (Hanefi, erkek)

- **Tekbir:** “Allahu Ekber”; başparmaklar kulak memelerine değer, avuçlar kıbleye bakar.
- **Kıyam:** Sağ el sol elin üstünde, göbeğin altında bağlanır.
- **Rükû:** “Allahu Ekber”; 3× Sübhâne Rabbiyel Azîm; eller dizlerde, sırt düz.
- **Doğrul:** Semiallâhü limen hamideh; Rabbenâ lekel hamd.
- **Secde:** “Allahu Ekber”; 3× Sübhâne Rabbiyel A’lâ; alın ve burun yerde, eller kulak hizasında, dirsekler yerden kalkık.
- **Oturuş:** Sol ayak yere yatırılır ve üstüne oturulur; sağ ayak dik, parmaklar kıbleye bakar; eller dizlerin üstünde.
- **Selam:** Önce sağa, sonra sola: “Esselâmü aleyküm ve rahmetullah.”
- Geçişlerde “Allahu Ekber” denir; rükûdan kalkış ve selam hariç.

## Dualar ve sûreler (Türkçe okunuş)

Okunuşlar `index.html` içindeki `DUA` nesnesindedir ve PDF rehberle birebir aynıdır: Eûzü ve Besmele, Sübhaneke, Fâtiha (+ “Âmin”), İhlâs, Kevser, Tahiyyat, Allahümme Salli, Allahümme Bârik, Rabbenâ âtinâ, Rabbenağfirlî, Kunut 1, Kunut 2. Arayüzde her zaman şu not bulunur: “Doğru telaffuzu ailenle veya Kur’an öğretmeninle çalış.”

## Arapça metinler (`AR`)

Her duanın Arapçası `index.html` içindeki `AR` nesnesindedir (harekeli). **Satır sayısı Türkçe okunuşun satır sayısına birebir eşittir** (Türkçe `DUA[k].x` metni `. ` ile bölünür). Bir satır eklenir/çıkarılırsa ikisi birlikte güncellenmelidir. Sübhaneke Hanefi/Diyanet metnidir (“ve celle senâük” yoktur). Fâtiha’nın sonuna “آمِينَ” eklenmiştir; Besmele ayrı dua olarak (Eûzü ile) verilir.

## Namaz vakitleri

- Vakitler önce Diyanet’in Nuenen yıllık takviminden (`data/vakitler-<yıl>.json`) alınır; yoksa cihazda hesaplanır. “Camiinin takvimine uy” notu her zaman kalır. Takvim dosyası elle düzenlenmez; yalnızca `scripts/vakit-indir.mjs` üretir.
- Yedek hesap cihazda yapılır (Nuenen 51.4708 K, 5.5520 D, saat dilimi Europe/Amsterdam).
- Diyanet açıları: imsak 18°, yatsı 17°, ikindi **asr-ı evvel** (gölge katsayısı 1), güneş doğuşu/batışı 0.833°.
- Yüksek enlem (yaz): imsak/yatsı bulunamazsa açıya dayalı gece payı kullanılır.
- Yedek hesapta temkin payı uygulanmaz → değerler **yaklaşıktır**; arayüzdeki uyarı korunur.
