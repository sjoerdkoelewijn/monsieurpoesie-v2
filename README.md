# Monsieur Poesie

Website voor [monsieurpoesie.nl](https://monsieurpoesie.nl): korte gedichten, elk op een
beeldvullende foto, als verticale scroll-snap "slides". Één repo, flat-file content,
bewerkbaar met **TinaCMS**.

## Stack

- **Astro 5** (SSG, `output: 'static'`) op **Netlify**.
- **TinaCMS** (Tina Cloud, free tier) als editing-laag — content wordt als Markdown/JSON
  in deze repo bewaard; er is **geen database of aparte backend**.
- Content lezen: Astro **Content Collections** (typed, Zod) uit `content/`.
- Beeld: in de repo (`src/assets/images/`), door Astro geoptimaliseerd naar webp.
- Formulieren: **Netlify Forms**. Analytics: **Plausible** (na cookie-consent).

## Content

| Pad | Wat |
|-----|-----|
| `content/gedichten/NN-slug.md` | Eén gedicht per bestand (`volgorde` bepaalt de plek in de stroom) |
| `content/over/index.md` | Over-pagina (titel, body, seo) |
| `content/contact/index.md` | Contactpagina (titel, intro, e-mail, seo) |
| `content/instellingen/index.json` | Logo, menu, footer, leesbaarheids-knoppen (`photoDim`, `scrimStrength`), home-SEO, standaard OG-afbeelding |

Per gedicht kiest de auteur een `layout`: `fullbleed-center` · `split` · `panorama`
(leeg = automatisch afgeleid uit de beeldverhouding), plus varianten
(`paneelPositie`, `paneelKleur`, `focuspunt`) en optionele overrides van de twee
leesbaarheids-knoppen.

## Lokaal draaien

```bash
npm install

# 1) Alleen de site (statisch, zonder CMS):
npm run dev            # http://localhost:4321

# 2) Mét TinaCMS (om content te bewerken):
npm run tina:dev       # site op :4321, admin op /admin/index.html, GraphQL op :4001
```

`npm run tina:dev` werkt **offline** (lokale modus, geen Tina Cloud nodig). Open
`http://localhost:4321/admin/index.html` om de content in een formulier-UI te bewerken;
wijzigingen worden direct naar de Markdown-bestanden geschreven.

### Beeld toevoegen

Zet nieuwe foto's in `src/assets/images/` (Tina's media-map). Verwijs ernaar als
`/images/bestandsnaam.jpg`. Astro optimaliseert ze bij de build.
Tina Cloud free tier heeft een cap van **100 MB per bestand** — houd foto's compact.

## Build

```bash
npm run build          # statische build → dist/  (huidige Netlify-deploy)
npm run tina:build     # build mét /admin — vereist Tina Cloud env vars (zie hieronder)
```

## Deploy & de Tina → GitHub → Netlify keten

De site draait als gewone Git-gebaseerde Netlify-deploy. Er is **geen build hook nodig**:
Tina Cloud commit bewerkingen rechtstreeks naar GitHub, en Netlify herbouwt bij elke push.

**Nu (nog geen Tina Cloud):** Netlify build command = `npm run build` (statisch). De site
is volledig te bekijken; content bewerk je lokaal via `npm run tina:dev`.

**Tina Cloud aanzetten (Phase 4):**

1. Maak op [app.tina.io](https://app.tina.io) een project en koppel deze GitHub-repo.
   Tina geeft een **Client ID** en een **read-only token**.
2. Zet in Netlify (Site settings → Environment variables):
   - `TINA_PUBLIC_CLIENT_ID`
   - `TINA_TOKEN`
   - (optioneel) `SITE_URL`, `PUBLIC_PLAUSIBLE_DOMAIN`
3. Zet de Netlify **build command** op `npm run tina:build` (zie `netlify.toml`).
4. Deploy. Nu werkt `/<site>/admin` in productie: inloggen met je Tina Cloud-account,
   bewerken, opslaan → commit naar GitHub → automatische Netlify-rebuild.

## Env vars

| Var | Waar voor | Nodig |
|-----|-----------|-------|
| `SITE_URL` | canonical / sitemap / OG | optioneel (valt terug op Netlify `URL`) |
| `PUBLIC_PLAUSIBLE_DOMAIN` | Plausible analytics | optioneel |
| `TINA_PUBLIC_CLIENT_ID` | Tina Cloud | pas voor productie-`/admin` (Phase 4) |
| `TINA_TOKEN` | Tina Cloud | pas voor productie-`/admin` (Phase 4) |

## SEO & toegankelijkheid

Per-pagina meta/OG/Twitter uit het `seo`-veld, canonical op `SITE_URL`, `sitemap.xml`
(+ `robots.txt`), JSON-LD (`Organization`/`WebSite` sitewide + `ItemList`/`CreativeWork`
voor de gedichten). WCAG 2.1 AA: semantische landmarks, toetsenbord-navigeerbaar menu,
zichtbare focus, `prefers-reduced-motion` gerespecteerd.
