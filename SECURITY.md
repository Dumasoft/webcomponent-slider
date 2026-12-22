# Seguridad

## Versiones con soporte

Solo la última versión publicada recibe correcciones de seguridad.

## Cómo avisar de una vulnerabilidad

No abras una issue pública. Usa **Report a vulnerability** en la pestaña *Security* del repositorio
(avisos privados de GitHub). Respondemos en un plazo de 7 días y publicamos la corrección junto con un aviso
cuando esté lista.

## Qué garantiza el componente

- Los textos de `content` y `texts` se insertan siempre como texto: nunca se interpretan como HTML.
- Los enlaces y las imágenes solo aceptan URLs `http(s)`, relativas o anclas. Se descartan `javascript:`, `data:`
  y cualquier otro esquema, también con tabuladores o saltos de línea intercalados.
- No usa `innerHTML`, `eval` ni estilos en línea: funciona con una Content Security Policy estricta
  (`style-src 'self'`) y con `require-trusted-types-for 'script'`. Ver `examples/csp.html`.
- No tiene dependencias en tiempo de ejecución.

Las URLs que entran por `content` las decide la web que usa el componente: si vienen de usuarios, la web debe
validar a dónde pueden apuntar.
