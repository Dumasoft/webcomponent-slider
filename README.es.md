# dumasoft-slider

[English](https://github.com/Dumasoft/webcomponent-slider/blob/main/README.md) · **Español**

[![Tests](https://github.com/Dumasoft/webcomponent-slider/actions/workflows/test.yml/badge.svg)](https://github.com/Dumasoft/webcomponent-slider/actions/workflows/test.yml)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-blue.svg)](https://github.com/Dumasoft/webcomponent-slider/blob/main/LICENSE)

Carrusel de imágenes accesible como web component. Un único diseño que cada web adapta desde su propia hoja de
estilos con variables CSS y `::part()`, y cuyos textos se pueden traducir. Sin dependencias, unos 5 KB con gzip.

![dumasoft-slider con el diseño por defecto](https://raw.githubusercontent.com/Dumasoft/webcomponent-slider/main/docs/images/slider.es.jpg)

```html
<dumasoft-slider
    timer="6000"
    content='[{"image": "/img/portada.jpg", "title": "Nuestro último proyecto", "label": "Novedad", "url": "/proyectos/"}]'>
</dumasoft-slider>
```

## Características

- **Configurable desde fuera**: colores, medidas, tipografía y textos se cambian en la web que lo usa, sin tocar el
  componente.
- **Accesible**: botón de pausa, navegación con teclado, anuncios para lectores de pantalla, diapositivas ocultas
  inertes y respeto a `prefers-reduced-motion`.
- **Ligero**: sin dependencias, una sola hoja de estilos compartida por todas las instancias y carga de imágenes
  bajo demanda.
- **Seguro**: no interpreta HTML de los datos, descarta URLs `javascript:` y funciona con una CSP estricta y
  Trusted Types.
- **Táctil**: se puede deslizar con el dedo.

## Instalación

Con npm:

```bash
npm install dumasoft-slider
```

```js
import 'dumasoft-slider'
```

Al importarlo se registra la etiqueta `<dumasoft-slider>`. Si solo necesitas la clase o los tipos:

```ts
import {Slider, type ItemSlider, type SliderTexts} from 'dumasoft-slider'
```

Sin bundler, desde un CDN:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/dumasoft-slider/dist/index.min.js"></script>
```

## Atributos

| Atributo     | Descripción                                                                                   | Por defecto  |
|--------------|-----------------------------------------------------------------------------------------------|--------------|
| `content`    | JSON con la lista de diapositivas. Ver [Contenido](#contenido).                               | `[]`         |
| `timer`      | Milisegundos que dura cada diapositiva. Mínimo 1000.                                          | `5000`       |
| `texts`      | JSON con los textos que se quieren cambiar. Ver [Textos](#textos).                            | En español   |
| `aria-label` | Nombre del carrusel para lectores de pantalla.                                                | `Destacados` |

Los atributos se pueden cambiar en cualquier momento y en cualquier orden: el componente se actualiza solo. Cambiar
`timer` no vuelve a pintar las diapositivas.

## Contenido

`content` es una lista de diapositivas:

```json
[
    {
        "image": "https://example.com/portada.jpg",
        "title": "Nuestro último proyecto",
        "url": "/proyectos/",
        "label": "Novedad",
        "alt": "Equipo trabajando en la oficina",
        "link_text": "Ver proyecto"
    }
]
```

| Campo       | Obligatorio | Descripción                                                                      |
|-------------|-------------|----------------------------------------------------------------------------------|
| `image`     | Sí          | URL de la imagen.                                                                |
| `title`     | Sí          | Título de la diapositiva.                                                        |
| `url`       | No          | Destino del enlace. Sin `url` la diapositiva no lleva enlace.                    |
| `label`     | No          | Texto pequeño sobre el título: sección, fecha, «Novedad»…                        |
| `alt`       | No          | Texto alternativo de la imagen. Si falta se usa el título.                       |
| `link_text` | No          | Texto del enlace. Si falta se usa el texto `readMore`.                           |

Los textos se muestran tal cual, sin interpretar HTML. En `image` y `url` solo se aceptan URLs `http(s)`,
relativas o anclas; cualquier otra (`javascript:`, `data:`…) se descarta.

Desde una plantilla de servidor basta con escapar el JSON para un atributo HTML. Por ejemplo, en Django:

```django
<dumasoft-slider content="{{ slides_json }}"></dumasoft-slider>
```

## Textos

Todos los textos visibles y los que leen los lectores de pantalla están en español por defecto. Con `texts` se
cambian solo los que se indiquen:

```html
<dumasoft-slider
    aria-label="Featured stories"
    texts='{"previous": "Previous slide", "next": "Next slide", "pause": "Pause", "play": "Play",
            "goTo": "Go to slide {n}", "readMore": "Read more", "carousel": "carousel", "slide": "slide",
            "slideLabel": "{n} of {total}", "announce": "Slide {n} of {total}: {title}"}'
    content='[...]'>
</dumasoft-slider>
```

| Clave        | Por defecto                            | Dónde se usa                                          |
|--------------|----------------------------------------|-------------------------------------------------------|
| `region`     | `Destacados`                           | Nombre del carrusel si no hay `aria-label`.           |
| `carousel`   | `carrusel`                             | Tipo de región que anuncian los lectores de pantalla. |
| `slide`      | `diapositiva`                          | Tipo de cada diapositiva.                             |
| `slideLabel` | `{n} de {total}`                       | Nombre de cada diapositiva.                           |
| `announce`   | `Diapositiva {n} de {total}: {title}`  | Aviso al cambiar de diapositiva a mano.               |
| `goTo`       | `Ir a la diapositiva {n}`              | Botones de los puntos.                                |
| `previous`   | `Diapositiva anterior`                 | Botón anterior.                                       |
| `next`       | `Diapositiva siguiente`                | Botón siguiente.                                      |
| `pause`      | `Pausar`                               | Botón de pausa mientras pasa solo.                    |
| `play`       | `Reanudar`                             | Botón de pausa mientras está parado.                  |
| `readMore`   | `Leer más`                             | Texto del enlace si la diapositiva no trae `link_text`. |

`{n}`, `{total}` y `{title}` se sustituyen por la posición, el número de diapositivas y el título. Los textos por
defecto se exportan como `DEFAULT_TEXTS`.

## Personalización

### Variables CSS

Se definen en la hoja de estilos de la web:

```css
dumasoft-slider {
    --slider-height: 32rem;
    --slider-accent: #A21F38;
    --slider-accent-hover: #7E1629;
    --slider-font: 'Source Sans Pro', sans-serif;
    --slider-max-width: 75rem;
}
```

| Variable                | Por defecto                              | Qué cambia                                         |
|-------------------------|------------------------------------------|----------------------------------------------------|
| `--slider-height`       | `clamp(20rem, 60vh, 36rem)`              | Alto del carrusel.                                 |
| `--slider-background`   | `#171717`                                | Fondo mientras carga la imagen.                    |
| `--slider-color`        | `#fff`                                   | Color del texto y de los controles.                |
| `--slider-accent`       | `#990000`                                | Enlace, barra de progreso, marca de la etiqueta y botones al pasar el ratón. |
| `--slider-accent-hover` | `#700000`                                | Enlace al pasar el ratón.                          |
| `--slider-font`         | `inherit`                                | Tipografía. Por defecto, la de la web.             |
| `--slider-max-width`    | `75rem`                                  | Ancho del texto y los controles, para alinearlos con la web. |
| `--slider-gutter`       | `1.5rem`                                 | Margen lateral del texto y los controles.          |
| `--slider-overlay`      | Degradado negro desde abajo              | Capa sobre la imagen para que el texto se lea.     |
| `--slider-image-fit`    | `cover`                                  | `object-fit` de la imagen.                         |
| `--slider-title-size`   | `clamp(2rem, 1.1rem + 3.2vw, 3.75rem)`   | Tamaño del título.                                 |
| `--slider-transition`   | `.9s`                                    | Duración del fundido entre diapositivas.           |

### Partes

Para cambios que no cubren las variables, cada pieza se puede estilizar con `::part()`:

```css
dumasoft-slider::part(title) {
    text-transform: uppercase;
}

dumasoft-slider::part(caption) {
    text-align: center;
}
```

![dumasoft-slider con otro color de acento, tipografía con serifa y textos en inglés](https://raw.githubusercontent.com/Dumasoft/webcomponent-slider/main/docs/images/slider-custom.jpg)

Partes disponibles: `item`, `image`, `caption`, `label`, `title`, `link`, `controls`, `dot`, `counter`, `button` y
`progress`.

Mientras el pase automático está parado, el elemento lleva el atributo `data-paused`, por si la web quiere darle
otro estilo.

## API JavaScript

```js
const slider = document.querySelector('dumasoft-slider')

slider.next()          // siguiente diapositiva
slider.previous()      // anterior
slider.goTo(2)         // tercera diapositiva (empieza en 0)
slider.currentIndex    // diapositiva visible
```

El contenido se cambia como cualquier atributo:

```js
slider.setAttribute('content', JSON.stringify(slides))
```

## Accesibilidad

Sigue el patrón de carrusel de las [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/):

- El pase automático se para con el ratón encima, con el foco de teclado dentro, con la pestaña oculta y con el
  botón de pausa.
- Con `prefers-reduced-motion` no pasa solo ni hay transiciones; el botón de pausa empieza en «Reanudar».
- Las flechas del teclado cambian de diapositiva. Si el foco estaba en la que se oculta, pasa a la nueva.
- Las diapositivas ocultas son `inert`, así que no reciben el foco ni las leen los lectores de pantalla.
- Los cambios pedidos por el usuario se anuncian; los del pase automático no, para no interrumpir.

## Compatibilidad

Navegadores actuales: Chrome y Edge 111+, Firefox 113+ y Safari 16.4+.

## Seguridad

Ver [SECURITY.md](https://github.com/Dumasoft/webcomponent-slider/blob/main/SECURITY.md) para saber qué garantiza el componente y cómo avisar de una vulnerabilidad.

## Desarrollo

```bash
npm install
npm test          # compila y pasa los tests en Chrome headless
npm run lint
npm run build     # genera dist/
```

En `examples/` hay una página con el diseño por defecto y otro configurado, y otra con una CSP estricta. Para
verlas, compila y sirve la carpeta del proyecto con cualquier servidor estático, por ejemplo
`python3 -m http.server`, y abre `http://localhost:8000/examples/`.

Ver [CONTRIBUTING.md](https://github.com/Dumasoft/webcomponent-slider/blob/main/CONTRIBUTING.md) para proponer cambios.

## Licencia

[MIT](https://github.com/Dumasoft/webcomponent-slider/blob/main/LICENSE) © Dumasoft
