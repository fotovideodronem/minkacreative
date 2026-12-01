# CMS setup (Keystatic)

Web používá **Keystatic**. V lokálním vývoji spusť Astro příkazem `npm run dev` a otevři
`http://localhost:4321/keystatic/`. Lokální režim zapisuje úpravy přímo do souborů projektu
(nepublikuje je — pro nasazení je potřeba změny commitnout a pushnout).

V produkci běží Keystatic v **GitHub módu** na Cloudflare Workers
(`https://minka-creative.minka-creative.workers.dev/keystatic/`). Worker servíruje
předrenderovaný statický web a serverový kód spouští pouze pro Keystatic a dynamické trasy.

## Kam se ukládají fotky a videa

- **Fotky a náhledy videí (postery):**
  Při nahrání přes **Knihovnu médií (`media`)** se originál uloží do složky `src/assets/media/`
  a metadata do `src/content/media/*.yaml` přímo v GitHub repozitáři `fotovideodronem/minkacreative`.
  Při buildu Astro (`astro:assets`) ze zdrojové fotky automaticky vytvoří optimalizované
  varianty **WebP a AVIF** v několika rozlišeních.
  *Tip:* Nahrávej exportované fotky v rozumné webové velikosti (např. delší strana 2400–3000 px,
  JPEG ~85 %, cca 0,5–2 MB/ks), aby repozitář zůstal rychlý.
- **Dlouhá videa:**
  Do Gitu se nenahrávají. V Knihovně médií vyber `Typ média = Video (odkaz)`, nahraj náhledový
  obrázek (poster) a vlož URL z **YouTube, Vimeo nebo Bunny Stream** (případně přímé MP4).
- **Hero video smyčka na titulce:**
  Krátká smyčka bez zvuku (6–10 s, do ~4 MB) se nastavuje volitelným polem `Hero video smyčka`
  v sekci **Titulní stránka (/)** jako URL (např. z externího CDN / Cloudflare R2 nebo `public/video/...`).

## Co jde v CMS upravovat

- **Média a portfolio:**
  - `Knihovna médií`: fotky, postery, videa (URL + délka), `alt` texty, popisky, SEO pole.
  - `Portfolio projekty`: metadata, kategorie, služby, galerie a video z knihovny médií, propojení na referenci, popis projektu.
  - `Reference` a `Časté dotazy (/faq/)`.
- **Stránky webu:**
  - `Titulní stránka (/)`: všechny texty, hero (vč. video smyčky), souhrn, fakta důvěry, 3 karty služeb (vč. cen od a fotek), celošířková sekce, video, galerie i nadpisy sekcí.
  - `Přehled služeb (/sluzby/)`: úvod, 3 hlavní služby, 4 oborová řešení (texty i fotky), CTA.
  - `Stránky služeb a oborů`: kompletní obsah všech 10 podstránek (`/sluzby/foto/`, `/sluzby/video/`, `/sluzby/dron/`, `/pro-firmy/`, `/stavebni-fotoreporty/`, `/interiery-architektura/`, `/obce-mesta-turismus/`, `/eventy/`, `/maturitni-plesy/`, `/fotograf-vlasim/`) vč. parametrů (cen od, dodání), přínosů, galerií, videa, kroků spolupráce, výběru souvisejících projektů, lokálního FAQ a CTA.
  - `Stránka O mně (/o-mne/)`: úvod, odstavce, portrétní fotka, kroky spolupráce, CTA.
  - `Ostatní stránky`: SEO a hlavičky pro `/portfolio/`, `/reference/`, `/faq/`, `/kontakt/`, `/dekuji/`.
  - `Ochrana osobních údajů`: nadpis, úvod a jednotlivé odstavce zásad.
- **Nastavení:**
  - `Kontakty a globální nastavení`: telefon, e-mail, IČO, oblast působení, sociální sítě, loga klientů, výchozí texty spodního CTA pásu, nastavení formuláře (Formspree) a analytiky (Plausible / Umami).

## Cloudflare & GitHub přihlášení

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (nebo lokálně `npm run cf:deploy`)
- V Cloudflare dashboardu (**Workers & Pages → minka-creative → Settings → Variables and Secrets**)
  jsou nastavené tajné proměnné `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET` a `KEYSTATIC_SECRET`.
- Ve `wrangler.jsonc` je nastaven `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
- Repozitář pro GitHub storage v `keystatic.config.ts`: `fotovideodronem/minkacreative`.
