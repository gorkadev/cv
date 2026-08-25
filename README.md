# CV — Gorka Erdozáin Carrascal

CV de una página en A4, dirigido por datos y pensado para pasar filtros ATS:
una sola columna, sin imágenes, sin tablas de maquetación y con todo el
contenido como texto seleccionable en el PDF.

## Uso

```bash
pnpm install
pnpm dev          # edición en caliente en http://localhost:5173
pnpm pdf          # genera out/CV_Gorka_Erdozain.pdf
pnpm check:print  # verifica que nada quede invisible al imprimir
```

`pnpm pdf` falla con código 1 si el contenido se desborda de una página, así que
sirve tal cual en un hook o en CI.

## Estructura

| Ruta | Qué es |
|------|--------|
| `src/data/cv.es.ts` | **El contenido.** Es el único archivo que se toca para actualizar el CV |
| `src/types.ts` | Forma de los datos, compartida por todos los idiomas |
| `src/components/CV.tsx` | La plantilla. Escala tipográfica y espaciado en milímetros |
| `src/styles.css` | Paleta monocroma y reglas de impresión A4 |
| `scripts/pdf.mjs` | Renderiza con Chrome headless y mide si cabe en una página |
| `scripts/print-check.mjs` | Comprueba que ninguna animación deje contenido oculto en el PDF |
| `scripts/with-preview.mjs` | Levanta el servidor de preview alrededor de los dos anteriores |

Para una versión en inglés: crear `src/data/cv.en.ts` con el mismo tipo `CvData`
y cambiar el import en `src/main.tsx`. La plantilla no se duplica.

## Navegador para el PDF

El script usa el Chrome instalado en el sistema (`channel: 'chrome'`). Si hace
falta apuntar a otro binario:

```bash
PUPPETEER_EXECUTABLE_PATH="/ruta/al/navegador" pnpm pdf
```

## Animación

El CV se ve en pantalla y se imprime desde el mismo componente. Todas las reglas
de movimiento viven dentro de `@media screen`, de forma que la impresión nunca ve
una animación ni una opacidad menor que 1.

Es una entrada por bloques al cargar, con 50 ms de desfase entre ellos: 260 ms,
`translateY(6px)` y `opacity`, con curva `cubic-bezier(0.23, 1, 0.32, 1)`. No hay
revelado por scroll a propósito — quien lee un CV debe verlo entero desde el
primer instante. Con `prefers-reduced-motion` queda solo el fundido.

`pnpm check:print` existe para que una regla de movimiento que se escape de su
`@media screen` no llegue a producir un PDF en blanco.

## Reglas de contenido

- Cada dato del CV debe ser trazable a evidencia real. Nada aspiracional.
- Las tecnologías solo se listan si hay trabajo hecho con ellas.
- Las métricas de escala del producto se redactan como contexto, no como logro propio.
