# dumasoft-slider

**English** · [Español](https://github.com/Dumasoft/webcomponent-slider/blob/main/README.es.md)

[![Tests](https://github.com/Dumasoft/webcomponent-slider/actions/workflows/test.yml/badge.svg)](https://github.com/Dumasoft/webcomponent-slider/actions/workflows/test.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/Dumasoft/webcomponent-slider/blob/main/LICENSE)

An accessible image carousel as a web component. A single design that each site adapts from its own stylesheet
with CSS custom properties and `::part()`, with translatable texts. No dependencies, about 5 KB gzipped.

![dumasoft-slider with the default design](https://raw.githubusercontent.com/Dumasoft/webcomponent-slider/main/docs/images/slider.jpg)

```html
<dumasoft-slider
    timer="6000"
    content='[{"image": "/img/cover.jpg", "title": "Our latest project", "label": "New", "url": "/projects/"}]'>
</dumasoft-slider>
```

## Features

- **Configured from the outside**: colors, sizes, typography and texts are set by the site that uses it, without
  touching the component.
- **Accessible**: pause button, keyboard navigation, screen reader announcements, inert hidden slides and support
  for `prefers-reduced-motion`.
- **Lightweight**: no dependencies, one stylesheet shared by every instance and on-demand image loading.
- **Secure**: never interprets HTML from the data, discards `javascript:` URLs and works with a strict CSP and
  Trusted Types.
- **Touch-friendly**: swipe to change slides.

## Installation

With npm:

```bash
npm install dumasoft-slider
```

```js
import 'dumasoft-slider'
```

Importing it registers the `<dumasoft-slider>` tag. If you only need the class or the types:

```ts
import {Slider, type ItemSlider, type SliderTexts} from 'dumasoft-slider'
```

Without a bundler, from a CDN:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/dumasoft-slider/dist/index.min.js"></script>
```

## Attributes

| Attribute    | Description                                                                                   | Default      |
|--------------|-----------------------------------------------------------------------------------------------|--------------|
| `content`    | JSON list of slides. See [Content](#content).                                                 | `[]`         |
| `timer`      | Milliseconds each slide is shown. Minimum 1000.                                               | `5000`       |
| `texts`      | JSON with the texts you want to change. See [Texts](#texts).                                  | In Spanish   |
| `aria-label` | Name of the carousel for screen readers.                                                      | `Destacados` |

Attributes can be changed at any time and in any order: the component updates itself. Changing `timer` does not
re-render the slides.

## Content

`content` is a list of slides:

```json
[
    {
        "image": "https://example.com/cover.jpg",
        "title": "Our latest project",
        "url": "/projects/",
        "label": "New",
        "alt": "Team working in the office",
        "link_text": "See project"
    }
]
```

| Field       | Required | Description                                                                      |
|-------------|----------|----------------------------------------------------------------------------------|
| `image`     | Yes      | Image URL.                                                                       |
| `title`     | Yes      | Slide title.                                                                     |
| `url`       | No       | Link target. Without `url` the slide has no link.                                |
| `label`     | No       | Small text above the title: section, date, "New"…                                |
| `alt`       | No       | Alternative text for the image. Falls back to the title.                         |
| `link_text` | No       | Link text. Falls back to the `readMore` text.                                    |

Texts are shown as they are, without interpreting HTML. `image` and `url` only accept `http(s)`, relative or anchor
URLs; anything else (`javascript:`, `data:`…) is discarded.

From a server-side template, escaping the JSON for an HTML attribute is enough. For example, in Django:

```django
<dumasoft-slider content="{{ slides_json }}"></dumasoft-slider>
```

## Texts

All visible texts and the ones read by screen readers are in Spanish by default. `texts` changes only the ones you
pass. To use the carousel in English:

```html
<dumasoft-slider
    aria-label="Featured stories"
    texts='{"previous": "Previous slide", "next": "Next slide", "pause": "Pause", "play": "Play",
            "goTo": "Go to slide {n}", "readMore": "Read more", "carousel": "carousel", "slide": "slide",
            "slideLabel": "{n} of {total}", "announce": "Slide {n} of {total}: {title}"}'
    content='[...]'>
</dumasoft-slider>
```

| Key          | Default                                | Where it is used                                      |
|--------------|----------------------------------------|-------------------------------------------------------|
| `region`     | `Destacados`                           | Name of the carousel when there is no `aria-label`.   |
| `carousel`   | `carrusel`                             | Region type announced by screen readers.              |
| `slide`      | `diapositiva`                          | Type of each slide.                                   |
| `slideLabel` | `{n} de {total}`                       | Name of each slide.                                   |
| `announce`   | `Diapositiva {n} de {total}: {title}`  | Announcement when the user changes slide.             |
| `goTo`       | `Ir a la diapositiva {n}`              | Dot buttons.                                          |
| `previous`   | `Diapositiva anterior`                 | Previous button.                                      |
| `next`       | `Diapositiva siguiente`                | Next button.                                          |
| `pause`      | `Pausar`                               | Pause button while playing.                           |
| `play`       | `Reanudar`                             | Pause button while paused.                            |
| `readMore`   | `Leer más`                             | Link text when the slide has no `link_text`.          |

`{n}`, `{total}` and `{title}` are replaced by the position, the number of slides and the title. The default texts
are exported as `DEFAULT_TEXTS`.

## Customization

### CSS custom properties

Set them in the site's stylesheet:

```css
dumasoft-slider {
    --slider-height: 32rem;
    --slider-accent: #A21F38;
    --slider-accent-hover: #7E1629;
    --slider-font: 'Source Sans Pro', sans-serif;
    --slider-max-width: 75rem;
}
```

| Property                | Default                                  | What it changes                                    |
|-------------------------|------------------------------------------|----------------------------------------------------|
| `--slider-height`       | `clamp(20rem, 60vh, 36rem)`              | Carousel height.                                   |
| `--slider-background`   | `#171717`                                | Background while the image loads.                  |
| `--slider-color`        | `#fff`                                   | Color of the text and the controls.                |
| `--slider-accent`       | `#990000`                                | Link, progress bar, label mark and buttons on hover. |
| `--slider-accent-hover` | `#700000`                                | Link on hover.                                     |
| `--slider-font`         | `inherit`                                | Typography. Defaults to the site's.                |
| `--slider-max-width`    | `75rem`                                  | Width of the text and controls, to align them with the site. |
| `--slider-gutter`       | `1.5rem`                                 | Side margin of the text and controls.              |
| `--slider-overlay`      | Black gradient from the bottom           | Layer over the image so the text is readable.      |
| `--slider-image-fit`    | `cover`                                  | `object-fit` of the image.                         |
| `--slider-title-size`   | `clamp(2rem, 1.1rem + 3.2vw, 3.75rem)`   | Title size.                                        |
| `--slider-transition`   | `.9s`                                    | Duration of the fade between slides.               |

### Parts

For changes the custom properties don't cover, each piece can be styled with `::part()`:

```css
dumasoft-slider::part(title) {
    text-transform: uppercase;
}

dumasoft-slider::part(caption) {
    text-align: center;
}
```

![dumasoft-slider with another accent color, a serif typeface and English texts](https://raw.githubusercontent.com/Dumasoft/webcomponent-slider/main/docs/images/slider-custom.jpg)

Available parts: `item`, `image`, `caption`, `label`, `title`, `link`, `controls`, `dot`, `counter`, `button` and
`progress`.

While autoplay is stopped, the element has the `data-paused` attribute, in case the site wants to style it.

## JavaScript API

```js
const slider = document.querySelector('dumasoft-slider')

slider.next()          // next slide
slider.previous()      // previous slide
slider.goTo(2)         // third slide (zero-based)
slider.currentIndex    // visible slide
```

Content is changed like any other attribute:

```js
slider.setAttribute('content', JSON.stringify(slides))
```

## Accessibility

It follows the carousel pattern of the [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/):

- Autoplay stops with the mouse over it, with keyboard focus inside, when the tab is hidden and with the pause
  button.
- With `prefers-reduced-motion` there is no autoplay and no transitions; the pause button starts as "play".
- The arrow keys change slides. If focus was on the slide being hidden, it moves to the new one.
- Hidden slides are `inert`, so they don't receive focus and screen readers don't read them.
- Changes requested by the user are announced; autoplay changes are not, to avoid interruptions.

## Browser support

Current browsers: Chrome and Edge 111+, Firefox 113+ and Safari 16.4+.

## Security

See [SECURITY.md](https://github.com/Dumasoft/webcomponent-slider/blob/main/SECURITY.md) (in Spanish) for what the
component guarantees and how to report a vulnerability.

## Development

```bash
npm install
npm test          # builds and runs the tests in headless Chrome
npm run lint
npm run build     # generates dist/
```

`examples/` has a page with the default design and a customized one, and another with a strict CSP. To view them,
build and serve the project folder with any static server, for example `python3 -m http.server`, and open
`http://localhost:8000/examples/`.

See [CONTRIBUTING.md](https://github.com/Dumasoft/webcomponent-slider/blob/main/CONTRIBUTING.md) (in Spanish) to
propose changes.

## License

[MIT](https://github.com/Dumasoft/webcomponent-slider/blob/main/LICENSE) © Dumasoft
