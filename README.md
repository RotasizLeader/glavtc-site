# GLA Logistics Site

GLA Logistics tanitim sitesi icin hazirlanmis Vite tabanli statik projedir.

Bu proje:
- `glavtc.com` tanitim sitesi icindir
- `hub.glavtc.com` Laravel Hub projesinden tamamen ayridir
- static HTML/CSS/JS + Bootstrap mantigiyla calisir

## Teknoloji

- Vite
- Plain HTML
- Plain JavaScript
- Bootstrap 5
- Bootstrap Icons
- AOS
- PhotoSwipe
- Splide

## Local gelistirme

Bagimliliklari kur:

```bash
npm install
```

Gelistirme sunucusunu baslat:

```bash
npm run dev
```

Varsayilan local adres:

```text
http://localhost:5173
```

## Asset hazirlama

Projede orijinal agir gorseller `assets-source/` altinda tutulur.

Web'de kullanilan optimize dosyalar `public/images/` altina uretilir.

Optimize asset uretmek icin:

```bash
npm run prepare:assets
```

Bu komut:
- hero gorsellerini optimize eder
- galeri gorsellerini optimize eder
- ekip avatarlarini optimize eder
- favicon, apple-touch-icon ve og-image uretir

## Build

Uretim cikti almak icin:

```bash
npm run build
```

Build ciktilari:

```text
dist/
```

## Public dosyalar

Canliya cikacak statik dosyalarin kaynagi:

- `public/images/branding/`
- `public/images/hero/`
- `public/images/gallery/`
- `public/images/team/`
- `public/robots.txt`
- `public/sitemap.xml`
- `public/404.html`
- `public/gizlilik-politikasi/index.html`

## SEO ve paylasim

Projede su temel SEO ogeleri bulunur:

- canonical
- meta description
- Open Graph
- Twitter meta
- JSON-LD `Organization` ve `WebSite`
- `robots.txt`
- `sitemap.xml`

Paylasim gorseli:

- `public/images/branding/og-image.png`

## Onemli notlar

- Site Hub projesinden tamamen ayridir
- WordPress kullanilmaz
- prod yayininda static `dist/` klasoru servis edilir
- Discord linki ve ekip kartlari canli baglantilar icerir

## Dizin notlari

- `src/` uygulama kodlari
- `public/` canliya gidecek statik dosyalar
- `assets-source/` optimize edilmeden once saklanan kaynak gorseller
- `docs/` local notlar ve rehberler

## Git notlari

Su klasorler git'e girmez:

- `node_modules/`
- `dist/`
- `docs/`
- `.env`
