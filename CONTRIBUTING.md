# Contribuir

Gracias por querer mejorar `dumasoft-slider`.

## Antes de empezar

- Para fallos y propuestas, abre una issue explicando qué pasa o qué necesitas, con un ejemplo mínimo si puedes.
- Para vulnerabilidades, no abras una issue: sigue [SECURITY.md](SECURITY.md).

## Preparar el entorno

Necesitas Node.js 20 o superior y Chrome para los tests.

```bash
npm install
npm test
npm run lint
```

## Criterios

- **Un solo diseño, configurable desde fuera.** No se añaden temas ni textos de un proyecto concreto: si una web
  necesita algo distinto, se expone como variable CSS, parte (`::part`) o texto de `texts`.
- **Sin dependencias en tiempo de ejecución.**
- **Sin `innerHTML`.** El DOM se construye con `createElement`, y los textos se insertan como nodos de texto.
  Las URLs pasan por `safeUrl`.
- **Accesible.** Cualquier control nuevo funciona con teclado, tiene nombre para lectores de pantalla y respeta
  `prefers-reduced-motion`.
- **Con tests.** Cada cambio de comportamiento lleva su test en `test/test.js`.
- **Documentado.** Si cambia un atributo, una variable, una parte o un texto, actualiza los dos README
  (`README.md` en inglés y `README.es.md` en español) y el CHANGELOG.

## Pull requests

1. Crea una rama desde `main`.
2. Comprueba que `npm test` y `npm run lint` pasan; el CI los ejecuta en cada pull request.
3. Describe el cambio y, si es visual, añade una captura.
