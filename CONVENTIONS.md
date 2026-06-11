# Conventions

Notities over de structuur en patronen van deze site, zodat nieuwe pagina's
consistent blijven. Zie ook het plan: `hey-claude-ik-wil-swirling-boot.md`.

## Folder structure

```
/
  index.html
  layout/
    base.html     <- SSI layout met blocks (title, head, content, scripts)
    nav.html      <- gedeelde navigatie (include)
    footer.html   <- gedeelde footer (include)
  assets/
    css/
      reset.css   <- browser-reset, niet aanpassen tenzij echt nodig
      style.css   <- thema: kleuren/fonts via CSS variabelen + basislayout
    js/
    fonts/
    img/
  portfolio/      <- nog aan te maken (Fase 3)
  blog/
    posts/        <- nog aan te maken (Fase 4)
  gallery/
    works/        <- nog aan te maken (Fase 5)
```

## Nieuwe pagina toevoegen (copy-paste patroon)

Kopieer `index.html` als startpunt. Een pagina bestaat alleen uit een
`#layout` directive plus de blocks die je wilt invullen:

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

## SSI syntax referentie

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

## CSS

- Kleuren, fonts, spacing als CSS custom properties in `:root` van
  `assets/css/style.css` - pas die aan voor je eigen stijl, gebruik ze
  overal via `var(--naam)` i.p.v. losse waardes.
- `reset.css` verwijdert browser-defaults (list bullets, link-underlines,
  marges). Zet stijlen die je wél wilt (bv. underline op links) bewust
  terug in `style.css`.

## Bestandsnamen

- kebab-case voor alle bestanden, bv. `mijn-project.html`,
  `2026-06-11-eerste-post.html`.

## Lokaal testen

SSI wordt alleen door Nekoweb's servers verwerkt. `python -m http.server`
toont `<!--#...-->` directives als ruwe comments, niet als gerenderde
content. Opties:
- Pagina's reviewen als ruwe HTML/CSS/JS, SSI-resultaat checken na upload
- Een lokale SSI-dev-server gebruiken die include/layout/block/stats
  nabootst (zoek naar community tools voor "nekoweb ssi local server")
