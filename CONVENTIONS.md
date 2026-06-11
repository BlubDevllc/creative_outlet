# Conventions

Notities over de structuur en patronen van deze site, zodat nieuwe pagina's
consistent blijven. Zie ook het plan: .

## Folder structure

```
/
  index.html
  portfolio/
    index.html
    projects/
      example-project.html
  blog/
    index.html
    posts/
      example-post.html
  gallery/
    index.html
    works/
      example-work.html
  layout/             <- referentie voor later SSI-patroon (zie onderaan)
    base.html
    nav.html
    footer.html
  assets/
    css/
      reset.css       <- browser-reset, niet aanpassen tenzij echt nodig
      style.css       <- thema: kleuren/fonts via CSS variabelen + componenten
    js/
    fonts/
    img/
```

## Status: alle pagina's zijn momenteel standalone

Voor het stylen/ontwerpen is elke pagina (`index.html`,
`portfolio/index.html`, `blog/posts/example-post.html`, etc.) een volledig
zelfstandig HTML-bestand: nav + content + footer staan rechtstreeks in elk
bestand, geen `#layout`/`#include`. Zo kan je elke pagina direct in de
browser openen en live stylen via `assets/css/style.css`.

`layout/base.html`, `layout/nav.html` en `layout/footer.html` blijven staan
als referentie voor het SSI-patroon (zie hieronder). Zodra het ontwerp staat
en de site naar Nekoweb gaat, kunnen pagina's omgezet worden naar het
`#layout`-patroon om duplicatie van nav/footer te voorkomen.

## Nieuwe pagina toevoegen (huidige standalone patroon)

Kopieer de dichtstbijzijnde vergelijkbare pagina (bv. `portfolio/projects/example-project.html`
voor een nieuw project) en pas aan:

1. `<title>` in de `<head>` (patroon: `<!-- naam --> · <!-- TODO: merknaam -->`)
2. De inline `<script>document.documentElement.dataset.dosis = ...</script>`
   en de Google Fonts `<link rel="preconnect">` + stylesheet-link blijven
   staan (zie "Dosis-systeem" hieronder resp. Michroma + Space Grotesk,
   gebruikt door `style.css`)
3. `aria-current="page"` staat op de juiste nav-link (verplaats 'm niet
   abusievelijk mee bij het kopiëren)
4. De content in `<main>`
5. Links terug naar de overzichtspagina (`.back-link`)
6. Het `.ad-corner`-blok na `</main>` blijft staan (tagline + logo,
   zie "Beschikbare CSS-componenten")

### Padverwijzingen zijn relatief

Alle CSS-, nav- en interne links zijn **relatief** (geen `/...` paden), zodat
pagina's werken via `file://` (gewoon dubbelklikken) en via elke lokale
server, ongeacht subfolder. Patroon: ga met `../` terug naar de root, dan het
volledige pad vanaf de root:

| Bestand (diepte)                          | CSS / assets        | Home          | Portfolio              |
|--------------------------------------------|---------------------|---------------|-------------------------|
| `index.html` (0)                            | `assets/css/...`    | `index.html`  | `portfolio/index.html`  |
| `portfolio/index.html` (1)                  | `../assets/css/...` | `../index.html` | `../portfolio/index.html` |
| `portfolio/projects/example-project.html` (2) | `../../assets/css/...` | `../../index.html` | `../../portfolio/index.html` |

`.back-link` naar de sectie-index gaat altijd één niveau omhoog: `../index.html`.
Links naar een detailpagina binnen dezelfde sectie zijn gewoon het submap-pad,
bv. vanuit `portfolio/index.html` naar `projects/example-project.html`.

Bij conversie naar het SSI `#layout`-patroon (zie onderaan) worden dit weer
root-relative paden (`/portfolio/`, `/assets/...`), zoals Nekoweb verwacht.

## Beschikbare CSS-componenten (`assets/css/style.css`)

Thema "drie gescande advertenties" (<!-- TODO: merknaam -->): bruise-purple/
groengeel kleurgrading, Michroma (display) + Space Grotesk (body), met
scanlines/vignette/film-grain als vaste overlay (`body::before`/`::after` +
`html::after`, zwaarder dan voorheen voor een "gescand" effect) en
`cursor: crosshair`.

- `.site-nav` / `a[aria-current="page"]` - kleine vaste navigatie rechtsboven
  (pills, sick-glow op hover/actieve pagina), botst niet met fullscreen
  ad-pages
- `.ad-corner` / `.tagline` / `.logo` - tagline linksonder + logo
  (gradient-tekst) rechtsonder, op elke pagina na `</main>`. Op gewone
  pagina's `position: fixed` (watermerk), binnen `.ad-page` automatisch
  `position: absolute`
- `.ad-page` - fullscreen "advertentie"-sectie (homepage), `.ad-page h1` /
  `p.lead` voor titel + intro; meerdere `.ad-page`'s in `<main>` krijgen
  scroll-snap
  - `.pill-rack` / `.pill` - 4 klikbare "pillen" met PS-symbool
    (`data-symbol`) en melding (`data-message`); `.pill.taken` is de
    verdwijn-animatie; `.dosis-message` toont de melding/eindtekst
  - `.veins` / `.vein` - SVG met groeiende aderpaden (stroke-animatie);
    `.scar` - PS-symbool-littekens met flicker
  - `.bijsluiter` - "papieren" bijsluiter-paneel (kolommen, `dt`/`dd` voor
    werkzame stof / dosering / bijwerkingen / etc.)
- `.page-header` - titelblok bovenaan overzichtspagina's (portfolio/blog/gallery),
  gebruikt `.eyebrow` + `h1`
- `.transmissions` / `.tx` / `.tx-visual` / `.tx-glyph` / `.tx-text` -
  lijst-layout op overzichtspagina's (één `.tx` per item). `.tx-visual` mag
  een `<span class="tx-glyph">` (gradient-tekst) of `<img>` bevatten
- `.post`, `.project`, `.work` - wrapper voor een los detailitem
  (gebruiken `.meta` voor datum/tags/tools)
- `.post__body` - inhoud van een blogpost/projectbeschrijving
- `.back-link` - "terug naar overzicht"-link
- `.eyebrow` - kleine uppercase label (gebruikt op meerdere plekken)
- `.scar` - utility class voor een incidentele RGB-split flicker

Kleuren, fonts, spacing staan als CSS custom properties in `:root` -
pas die aan voor je eigen stijl, gebruik ze overal via `var(--naam)`
i.p.v. losse waardes.

`reset.css` verwijdert browser-defaults (list bullets, link-underlines,
marges). Zet stijlen die je wél wilt bewust terug in `style.css`.

## Dosis-systeem (`assets/js/dosis.js`)

Op de homepage (`#pillen`) kan de bezoeker 4 "pillen" innemen. Per pil:
- de pil verdwijnt (`.taken`)
- een melding verschijnt in `.dosis-message` (tekst uit `data-message`)
- de dosis (0-4) wordt in `localStorage` opgeslagen en als `data-dosis`
  op `<html>` gezet

`style.css` gebruikt `html[data-dosis="1..4"] body` om de hele pagina
progressief te verzadigen (`filter: saturate(...)`). Omdat de dosis in
`localStorage` staat en élke pagina de inline
`<script>document.documentElement.dataset.dosis = ...</script>`-snippet in
`<head>` heeft, blijft die verzadiging zichtbaar op de hele site, ook na een
refresh of op een andere pagina - "er is geen weg terug". `dosis.js` zelf
(de klik-handlers) hoeft alleen op `index.html` geladen te worden.

## Bestandsnamen

- kebab-case voor alle bestanden, bv. `mijn-project.html`,
  `2026-06-11-eerste-post.html`.

## Lokaal testen

SSI wordt alleen door Nekoweb's servers verwerkt. `python -m http.server`
toont `<!--#...-->` directives als ruwe comments (onzichtbaar in de browser),
niet als gerenderde content - geen probleem zolang pagina's standalone zijn
(zie boven).

## SSI-patroon (voor later, zie `layout/`)

Een pagina in het `#layout`-patroon bestaat alleen uit een `#layout`
directive plus de blocks die je wilt invullen:

```html
<!--#layout file="~/layout/base.html" -->

<!--#block name="title" -->Paginatitel<!--#endblock-->

<!--#block name="content" -->
... jouw content hier ...
<!--#endblock-->
```

Beschikbare blocks in `layout/base.html`:
- `title` - komt in `<title>`
- `head` - extra `<link>`/`<meta>` tags specifiek voor deze pagina
- `content` - hoofdinhoud, wordt in `<main class="page">` geplaatst
- `scripts` - `<script>` tags, worden onderaan `<body>` geplaatst

Laat een block weg als je de default uit `base.html` wilt gebruiken.

### SSI syntax referentie

- `<!--#include file="pad" -->` - voegt een ander bestand in
- `<!--#layout file="pad" -->` - gebruik een layout-bestand met blocks
- `<!--#block name="naam" --> ... <!--#endblock -->` - definieert/overschrijft een blok
- `<!--#views -->`, `<!--#followers -->`, `<!--#updates -->` - Nekoweb statistieken (geen attributen)

**Padresolutie**: `~/pad` is relatief aan de project root (gebruik dit voor
includes/layouts, zoals in `layout/base.html`). `./pad` en `../pad` zijn
relatief aan het huidige bestand.

(Bron: officiële docs op nekoweb.org/ssi gaven een 403 bij het ophalen -
syntax hierboven is gebaseerd op een community-geschreven lokale SSI-server.
Check bij twijfel nekoweb.org/ssi zelf.)
