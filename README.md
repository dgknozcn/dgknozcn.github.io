# Ozars Studio web sitesi

ozarsstudio.com kaynak kodu. Next.js 16 (statik çıktı) + Tailwind CSS 4 + [Magic UI](https://magicui.design) bileşenleri (MIT, `components/magicui/` altında kopyalandı ve yer yer uyarlandı).

- `npm run dev`: yerel geliştirme
- `npm run build`: statik site `out/` klasörüne
- `main` dalına her push'ta GitHub Actions siteyi derleyip GitHub Pages'e yayınlar (`.github/workflows/deploy.yml`).

Metinler TR/EN: `components/site/t.tsx` içindeki `<T tr=".." en=".." />` iki dili de HTML'e yazar, sayfa açılmadan önce seçilen dil gösterilir.

`public/` altındaki `privacy.html`, `terms.html` (Tiny Junction), `app-ads.txt` ve `CNAME` olduğu gibi yayınlanır. `crimson-night-privacy.html` App Store Connect'te kayıtlı adres, yolu değişmemeli.
