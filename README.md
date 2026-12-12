# UNUTULMAZLAR — Türkiye'nin Ses Hafızası (React + Vite)

> Anadolu rock'tan arabeske, Türk sanat müziğinden tangoya: 11 şarkı, 11 plak, 11 hikâye. Tek bir kaydırma hareketiyle girilen, tarayıcıda çalışan etkileşimli bir müzik müzesi.

![Ana sahne: plaklar](screenshots/Web_Gelistirme_Yapay_Zeka_Ekran_Goruntusu.png)

**Canlı link:** https://unutulmazlar-react.netlify.app
**GitHub:** https://github.com/yagmurnergiz/unutulmazlar-react
**Geliştiren:** Yağmur Nergiz

> **Not:** Canlı sitede şarkılar çalmaz. Şarkı kayıtları telifli olduğu için GitHub'a ve canlı siteye eklenmedi. Kayıtlar yerelde `public/audio` klasörüne konduğunda her plak kendi şarkısını çalar (ayrıntı: *4. Kurulum → Ses kayıtları ve fotoğraflar hakkında*).

---

## 1. Proje nedir?

UNUTULMAZLAR, Türkiye'nin müzik hafızasını bir liste olarak değil, **fiziksel bir deneyim** olarak anlatır. Ziyaretçi karanlık bir odada plaklardan oluşan bir rafın karşısında durur, bir plak seçer ve aşağı kaydırır: plak kılıfından çıkar, pikaba oturur, iğne iner, şarkı başlar. Şarkının altında hikâyesi, sanatçısı, etkisi ve dönemi akar.

| Hareket | Ne yapar |
|---|---|
| **Sol / Sağ** | Bir plak seçer; raf WebGL'de fiziksel olarak kayar |
| **Aşağı kaydır** | O plağa girer: kılıf → pikap → iğne → müzik |
| **Yukarı kaydır** | Her şey tersine oynar, rafa dönülür |
| **Kalp butonu** | Plağı favorilere ekler (LocalStorage'da kalıcı) |

### Sayfalar

| Rota | İçerik |
|---|---|
| `/` | 3D plak rafı (öne çıkan kayıt) |
| `/record/:slug` | Tek bir plağın deneyimi |
| `/archive` | Katalog: tür, format, on yıl ve sıralama filtreleri (URL'de tutulur) |
| `/favorites` | **Yeni:** kullanıcının kalp ile sakladığı plaklar |
| `/artist/:slug` | Sanatçı biyografisi, zaman çizelgesi, kaynaklar |
| `/decade/:decade`, `/genre/:genre` | On yıla ve türe göre listeler |
| `/about` | Projenin yöntemi, lisans ve kaynak politikası |

---

## 2. Bu sürümde ne yapıldı? (Next.js → React + Vite)

Site ilk olarak Next.js 16 ile yazılmıştı. Ödev kapsamında aynı deneyim **Vite + React 19 + React Router** yapısına taşındı ve LocalStorage ile çalışan bir favoriler özelliği eklendi.

| Next.js'te | Bu projede |
|---|---|
| `app/` klasöründeki dosya tabanlı rotalar | `src/App.tsx` içinde React Router `<Routes>` |
| `next/link` | `src/lib/Link.tsx` — aynı `href` arayüzü, içeride React Router `Link` |
| `usePathname`, `useRouter` | `useLocation`, `useNavigate` |
| `next/dynamic` (`ssr: false`) | `React.lazy` + `<Suspense>` |
| `metadata`, `generateMetadata` | `src/lib/useMeta.ts` — başlık, açıklama, canonical'ı günceller |
| `notFound()` | Sayfa içinde `<NotFound />` döndürmek + `*` rotası |
| `next.config.ts` yönlendirmesi | `<Navigate>` ile eski `/record/seyyan-hanim-mazi` adresi |
| `next/font/google` | `index.html` içinde Google Fonts + CSS değişkenleri |
| `app/audio-manifest.json/route.ts` (sunucu) | `scripts/build-manifests.mjs` — dev/build öncesi statik JSON üretir |
| `async` sayfalar + `searchParams` | `useParams`, `useSearchParams` |
| `NEXT_PUBLIC_SITE_URL` | `VITE_SITE_URL` (`import.meta.env`) |

**Yeni özellik — Favoriler (LocalStorage):**
- `src/store/favoritesStore.ts`: zustand `persist` ara katmanı listeyi `unutulmazlar:favorites` anahtarıyla LocalStorage'a yazar.
- `src/components/ui/FavoriteButton.tsx`: arşivdeki her satırda kalp butonu (erişilebilir `aria-pressed`, küçük "pop" animasyonu).
- Menüde favori sayısı rozeti, `/favorites` sayfası ve "Clear the shelf" butonu.
- Ses ayarları (sessiz / ses düzeyi) da zaten LocalStorage'da tutuluyordu.

---

## 3. Kullanılan teknolojiler

- **React 19** + **TypeScript**
- **Vite 7** (geliştirme sunucusu ve derleme)
- **React Router 7** (istemci tarafı yönlendirme)
- **Three.js** + **React Three Fiber** + **drei** (3D plak, pikap, gramofon)
- **GSAP** + **ScrollTrigger**, **Lenis** (kaydırmaya bağlı koreografi ve yumuşak kaydırma)
- **Zustand** (durum yönetimi, LocalStorage kalıcılığı)
- **Web Audio API** (ses motoru, cızırtı ve ortam sesleri)
- **Saf CSS** (tek `globals.css`, CSS değişkenleri, `clamp()` ile akışkan tipografi)

---

## 4. Kurulum

Gerekenler: Node.js 20+ ve npm.

```bash
git clone https://github.com/yagmurnergiz/unutulmazlar-react.git
cd unutulmazlar-react
npm install
npm run dev        # http://localhost:3100
```

Diğer komutlar:

```bash
npm run build      # tip denetimi + üretim derlemesi (dist/)
npm run preview    # derlenmiş sürümü yerelde aç
npm run typecheck  # yalnızca TypeScript denetimi
```

İsteğe bağlı: `.env.example` dosyasını `.env` olarak kopyalayıp `VITE_SITE_URL` değerine canlı adresi yaz (canonical ve JSON-LD bağlantıları bunu kullanır).

### Ses kayıtları ve fotoğraflar hakkında
Şarkı kayıtları (`public/audio/**`) ve sanatçı fotoğrafları (`public/images/artists/*`) telif kapsamındadır; `.gitignore` bunları **bilerek** public depoya koymaz. Bu yüzden canlı sitede şarkılar çalmaz; site hata vermeden sessiz devam eder, fotoğraf yoksa çerçeve not ile boş kalır. Kayıtları yerelde aşağıdaki yapıyla `public/audio` klasörüne koyup `npm run dev` ile çalıştırınca her plak kendi şarkısını çalar:

```
public/audio/baris-manco/gulpembe.mp3
public/audio/cem-karaca/tamirci-ciragi.mp3
...
```

---

## 5. Yayına alma (Netlify)

1. Projeyi GitHub'da **public** bir depoya yükle.
2. Netlify → *Add new site* → *Import an existing project* → depoyu seç.
3. Build command: `npm run build` · Publish directory: `dist`
4. Ortam değişkeni: `VITE_SITE_URL = https://unutulmazlar-react.netlify.app`

Canlı sürümde ses kayıtları yer almaz (telif nedeniyle); sitenin tüm diğer özellikleri canlıda çalışır.

`public/_redirects` dosyası (`/* /index.html 200`) sayesinde `/archive`, `/record/...` gibi adresler doğrudan açıldığında da çalışır.

---

## 6. Yapay zeka hangi aşamalarda, nasıl kullanıldı?

Geliştirme sürecinde yapay zeka asistanı olarak **Claude** kullandım.

| Aşama | Yapay zekanın rolü | Benim rolüm |
|---|---|---|
| **Fikir ve planlama** | Ekranların (raf, plak sahnesi, arşiv, sanatçı sayfası) ve veri modelinin (`RecordEntry`: şarkı, sanatçı, hikâye, kaynaklar, format) birlikte planlanması | Konu seçimi, 11 sanatçının ve şarkının seçilmesi, deneyimin "üç hareket" kuralı |
| **Bileşen üretimi** | 3D sahne bileşenleri (pikap, gramofon, plak kılıfı), arşiv listesi, arama paneli, favori butonu taslakları | Görsel yön, renkler ve tipografinin her plak için ayarlanması, çıktının gözden geçirilmesi |
| **Taşıma (Next.js → Vite)** | Next'e özgü API'lerin tespiti ve karşılıklarının yazılması (yukarıdaki tablo), yönlendirme ve meta yönetimi | Hedef yapının seçilmesi, sonucun tarayıcıda denenmesi |
| **Hata ayıklama** | `lang` özniteliği yüzünden İngilizce başlıkların "FAVORİTES" diye büyütülmesi gibi hataların bulunması; tip denetimi ve konsol hatalarının kontrolü | Hataların doğrulanması |
| **Araştırma ve doğrulama** | Kaynak listesi taslağı | Her iddianın yayımlanmış bir kaynakla eşlenmesi; doğrulanmamış bilgilerin "Pending verification" olarak işaretlenmesi |
| **Dokümantasyon** | Bu README'nin taslağı | Düzenleme ve son kontrol |

**Örnek istemler:**
- *"Bu Next.js projesini yeni bir klasörde Vite + React + React Router'a taşı; next/link, next/navigation, next/dynamic, metadata ve route handler'ların karşılıklarını yaz, davranışı değiştirme."*
- *"Arşiv listesine zustand persist ile LocalStorage'da kalıcı bir favori butonu ekle; menüde sayı rozeti ve ayrı bir /favorites sayfası olsun. Erişilebilir olsun (aria-pressed)."*
- *"Plak sahnesindeki hareketleri zamanlayıcıya değil kaydırma konumuna bağla; yukarı kaydırınca sahne birebir geri oynasın."*

**Üretilen kodu nasıl doğruladım:** `npm run typecheck` ve `npm run build` hatasız geçti; tarayıcıda tüm rotalar, eski adres yönlendirmesi, 404 sayfası, favorilerin sayfa yenilendikten sonra korunması ve mobil görünüm tek tek denendi; konsolda hata yok.

---

## 7. Ekran görüntüleri

| Giriş | Arşiv |
|---|---|
| ![Giriş](screenshots/giris.png) | ![Arşiv](screenshots/arsiv.png) |

| Sanatçı sayfası | Favoriler (boş raf) |
|---|---|
| ![Sanatçı](screenshots/sanatci.png) | ![Favoriler](screenshots/favoriler-bos.png) |

---

## 8. Klasör yapısı

```
src/
  App.tsx              rotalar
  main.tsx             giriş noktası (BrowserRouter)
  pages/               sayfalar (Home, Record, Archive, Favorites, Artist, Decade, Genre, About, NotFound)
  components/          arayüz bileşenleri (shell, chapters, archive, ui)
  experience/          3D sahne, koreografi, çalışma zamanı
  audio/               Web Audio motoru ve sentez
  data/                11 kaydın verisi, kaynaklar, tipler
  store/               zustand depoları (deneyim, ses, favoriler)
  lib/                 Link köprüsü, useMeta, JSON-LD
scripts/build-manifests.mjs   ses manifesti + robots.txt
public/                ikon, imleçler, _redirects (ses ve fotoğraflar depoya girmez)
```
