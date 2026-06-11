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

1. `<title>` in de `<head>`
2. `aria-current="page"` staat op de juiste nav-link (verplaats 'm niet
   abusievelijk mee bij het kopiëren)
3. De content in `<main class="page">`
4. Links terug naar de overzichtspagina (`.back-link`)

CSS- en padverwijzingen (`/creative_outlet/assets/css/...`, `/portfolio/`,
etc.) zijn root-relative en hoeven niet aangepast te worden zolang de pagina
ergens binnen de site staat.

## Beschikbare CSS-componenten (`assets/css/style.css`)

- `.site-nav` / `a[aria-current="page"]` - navigatiebalk, actieve pagina
  krijgt accentkleur
- `.site-footer` - footer met statistieken
- `.hero` - intro-blok op de homepage
- `.links` - link-lijst op de homepage (knoppen)
- `.card-grid` / `.card` - grid van kaarten (portfolio-overzicht)
- `.post-list` / `.post-list__item` - lijst van blogposts met datum
- `.post`, `.project`, `.work` - wrapper voor een los item
  (gebruiken `.meta` voor datum/tags/tools)
- `.post__body` - inhoud van een blogpost
- `.gallery-grid` / `.gallery-grid__item` - grid van thumbnails
- `.back-link` - "terug naar overzicht"-link

Kleuren, fonts, spacing staan als CSS custom properties in `:root` -
pas die aan voor je eigen stijl, gebruik ze overal via `var(--naam)`
i.p.v. losse waardes. Huidige set is een Y2K-startpunt (felle accenten,
dashed borders, monospace headings) - vervang gerust.

`reset.css` verwijdert browser-defaults (list bullets, link-underlines,
marges). Zet stijlen die je wél wilt bewust terug in `style.css`.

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
