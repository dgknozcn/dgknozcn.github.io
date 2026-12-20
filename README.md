# Ozars Studio web sitesi

ozarsstudio.com kaynak kodu. Next.js 16 (statik çıktı) + Tailwind CSS 4 + [Magic UI](https://magicui.design) bileşenleri (MIT, `components/magicui/` altında kopyalandı ve yer yer uyarlandı).

- `npm run dev`: yerel geliştirme
- `npm run build`: statik site `out/` klasörüne
- `main` dalına her push'ta GitHub Actions siteyi derleyip GitHub Pages'e yayınlar (`.github/workflows/deploy.yml`).

Metinler TR/EN: `components/site/t.tsx` içindeki `<T tr=".." en=".." />` iki dili de HTML'e yazar, sayfa açılmadan önce seçilen dil gösterilir.

`public/` altındaki `privacy.html`, `terms.html` (Tiny Junction), `app-ads.txt` ve `CNAME` olduğu gibi yayınlanır. `crimson-night-privacy.html` App Store Connect'te kayıtlı adres, yolu değişmemeli.

## Crimson Night wiki

`/crimson-night/wiki` is generated from the game's source. After game data changes, regenerate it
from the GeceNobeti folder and commit the result:

```sh
npm run wiki:data -- ~/Desktop/Software/Ozars/GeceNobeti --commit $(git -C ~/Desktop/Software/Ozars/GeceNobeti rev-parse --short HEAD)
```

This rewrites `lib/wiki/data.json` and `public/wiki/cn/*.png`. Missing English strings are listed;
add them to `tools/wiki/en_overrides.json`. Hand-written texts (game modes) live in
`tools/wiki/extra.json`: add a new entry to `modes` to document a new mode.
