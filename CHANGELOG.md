# Cambios

## 2.0.0 — sin publicar

Un único diseño configurable desde la web que lo usa, en lugar de un tema por cliente.

### Cambios que rompen la compatibilidad

- Desaparecen los atributos `type`, `loading` y `controls`, y los diseños `normal` y `deltagel`. El diseño es el
  del antiguo tipo `hispt`; los colores, medidas y tipografía se cambian con [variables CSS](README.md#variables-css).
- Los controles (flechas, puntos, contador y pausa) aparecen siempre que hay más de una diapositiva. Para ocultarlos:
  `dumasoft-slider::part(controls) { display: none; }`, aunque sin el botón de pausa el carrusel deja de ser accesible.
- Sin `timer`, cada diapositiva dura 5 s (antes 1 s).
- `url` pasa a ser opcional: sin ella la diapositiva no lleva enlace.
- Desaparece la variable `--slider-timer`.

### Novedades

- Atributo `texts` para traducir o cambiar todos los textos, incluidos los de los lectores de pantalla.
- Variables `--slider-color`, `--slider-font`, `--slider-overlay`, `--slider-image-fit`, `--slider-title-size` y
  `--slider-transition`, y partes `image` y `counter`.
- API: `goTo()`, `next()`, `previous()` y `currentIndex`. Se exportan los tipos `ItemSlider` y `SliderTexts` y los
  textos `DEFAULT_TEXTS`.
- Deslizar con el dedo, flechas del teclado y pausa con el ratón, el foco o la pestaña oculta.

### Mejoras

- El DOM se construye sin `innerHTML`, las instancias comparten una hoja de estilos y solo se cargan la imagen
  visible y sus vecinas.
- El paquete publica un único módulo, su versión minificada y los tipos; las herramientas de desarrollo ya no se
  instalan como dependencias.

### Seguridad

- Se descartan enlaces `javascript:` camuflados con saltos de línea o tabuladores (`java\nscript:`).
- Un `timer` enorme ya no desborda `setInterval`.
- Compatible con una CSP estricta y con Trusted Types.

### Migrar desde 1.x

```html
<!-- 1.x -->
<dumasoft-slider type="hispt" timer="7000" content="..."></dumasoft-slider>

<!-- 2.0 -->
<dumasoft-slider timer="7000" content="..."></dumasoft-slider>
```

```css
dumasoft-slider {
    --slider-accent: #A21F38;
    --slider-accent-hover: #7E1629;
}
```

## 1.0.1

- Diseño `deltagel`, atributos `type` y `loading`, y ajustes de estilo.
- Tras esta versión, sin etiquetar: el diseño `deltagel` enlaza a la URL de la diapositiva.

## 1.0.0

- Primera versión: diseño `normal` con imagen y título, atributos `content` y `timer`.
