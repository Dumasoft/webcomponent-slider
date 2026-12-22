# Webcomponent Slider

Webcomponent configurable para cargar sliders en las webs de:

* DumaSoft
  
* BookRiders

* Yahoraque

* HISPT
  
* DeltaGel

**Modo de uso:**

Cuando instalemos este webcomponent en nuestro proyecto debemos añadir la siguiente etiqueta a nuestro código html

```
<dumasoft-slider content="" timer="10000" type="normal"></dumasoft-slider>
```

## Atributos

| Atributo     | Descripción                                                                                     |
|--------------|-------------------------------------------------------------------------------------------------|
| `content`    | JSON con las diapositivas (ver abajo).                                                          |
| `timer`      | Milisegundos que dura cada diapositiva. Mínimo 1000.                                            |
| `type`       | Diseño: `normal`, `deltagel` o `hispt`.                                                         |
| `controls`   | Pinta flechas, puntos, contador y pausa en cualquier tipo. El tipo `hispt` los lleva siempre.   |
| `loading`    | `true` muestra un cargador durante 3 segundos antes de empezar (pensado para `deltagel`).        |
| `aria-label` | Nombre del carrusel para lectores de pantalla. Por defecto «Destacados».                        |

El orden de los atributos no importa: el componente se vuelve a pintar cuando cambia cualquiera de ellos.

## Contenido

El atributo **content** debe contener una estructura similar a la siguiente:

```
    [
        {
            "image": "https://dumasoft.io/sliders/slider1.jpg", 
            "title": "Slider 1", 
            "url": "https://dumasoft.io/contact",
            "label": "Novedad",
            "alt": "Descripción de la imagen",
            "link_text": "Leer más"
        }
    ]
```

`image`, `title` y `url` son obligatorios. `label` y `link_text` solo los usa el tipo `hispt`; `alt` cae en el título si
falta. Los textos se escapan y solo se aceptan URLs `http(s)`, relativas o anclas.

## Comportamiento

* El pase automático se para con el ratón o el foco dentro del carrusel, con la pestaña oculta y con el botón de pausa.
* Con `prefers-reduced-motion` no hay pase automático ni transiciones.
* Se navega con las flechas del teclado y, en pantallas táctiles, deslizando.
* Las diapositivas ocultas llevan `inert` y `aria-hidden`; los cambios pedidos por el usuario se anuncian a los
  lectores de pantalla.

## Personalizar el tipo hispt

Desde la hoja de estilos de la web:

```css
dumasoft-slider {
    --slider-height: 32rem;
    --slider-accent: #A21F38;
    --slider-accent-hover: #7E1629;
    --slider-background: #171717;
    --slider-max-width: 75rem;   /* ancho del contenido, para alinearlo con la web */
    --slider-gutter: 1.5rem;
    --slider-font: 'Source Sans Pro', sans-serif;
}

dumasoft-slider::part(title) { text-transform: uppercase; }
```

Partes disponibles: `item`, `caption`, `label`, `title`, `link`, `controls`, `dot`, `button`, `progress`.

## Desarrollo

```
npm install --legacy-peer-deps
npm test
```
