# QA visual · Portada Sodimac v23

final result: passed

## Referencia y evidencia

- Fuente visual: `/var/folders/md/z8zqslt925vgsxpjqfxlg2500000gn/T/TemporaryItems/NSIRD_screencaptureui_7h48fo/Captura de pantalla 2026-11-30 a las 1.08.17 p. m..png`. Copia del área de la app: `review/cover-20261130-v23/referencia-portada.png`.
- Implementación: `http://localhost:4173/index.html#inicio`; captura de navegador `review/cover-20261130-v23/portada-final-lime.jpg`.
- Fuente: 2102 × 1168 px; crop de app (44, 25, 2078, 1137), 2034 × 1112 px a 2×. Viewport CSS: 1017 × 556. Implementación: 1017 × 556 px a DPR 1. Se redujo la fuente a 1× antes de comparar.
- Estado: slide 1 de 18, tema claro, sin índice abierto. Se conservan los textos de portada y los controles del deck.
- Comparación conjunta completa: `review/cover-20261130-v23/comparacion-final-lime.png`.
- Detalles conjuntos: `review/cover-20261130-v23/detalle-texto-final-lime.png`, `detalle-telefonos-final-lime.png` y `detalle-encabezado-final-lime.png`.

## Comparaciones y correcciones

1. Primera comparación: `review/cover-20261130-v23/comparacion-2.png`. P2: bloque de texto aproximadamente 6 px abajo y título algo estrecho. Se ajustaron desplazamiento, tracking y bajada. Evidencia posterior: comparación completa y detalle de texto finales.
2. Revisión adicional a 1440 × 960: `review/cover-20261130-v23/portada-1440.jpg`. P2: los teléfonos terminaban antes del borde inferior. Su ancho ahora toma también el alto del área verde. Evidencia posterior: `review/cover-20261130-v23/portada-1440-final.jpg`, con recorte inferior conservado.
3. Comparación final al viewport de referencia: no quedan diferencias accionables P0/P1/P2. Una captura intermedia tras cambiar el viewport resultó de 834 × 556 con un área escalada; se descartó como prueba y se volvió a capturar con getScreenshot. El archivo final mide 1017 × 556 y se comprobó antes de componer la comparación.

4. Indicación posterior de Isabel: usar el verde compartido `--lime`. Se cambió únicamente el fondo a ese token, se comprobó `rgb(173, 213, 0)` en el navegador y se capturó y comparó otra vez. La diferencia cromática frente a la imagen es intencional. No quedan diferencias P0/P1/P2.

## Superficies de fidelidad

- **Tipografía:** Lato local cargada, título Bold de 54 px y tracking −0,015 em; bajada de 22,5 px y contexto de 16 px. Título y bajada en una línea en el viewport de referencia. Jerarquía y posiciones coincidentes visualmente. La rasterización y compresión de la captura hacen pequeñas diferencias en trazos finos, P3.
- **Espacios y composición:** columnas de 53,44% / 46,56%, arte sin gutters desde el encabezado al pie, teléfonos a 16% / 4,1% y 41% / 12,4%, superpuestos y recortados abajo. Layout, márgenes y escala comprobados en la comparación conjunta.
- **Color:** papel y tinta existentes; el bloque de portada usa `var(--lime)` (#add500), por indicación posterior explícita de Isabel. La diferencia de verde con la captura original es intencional y reemplaza el ajuste inicial extraído de la imagen. Se comprobó el token y el fondo renderizado después del cambio.
- **Imágenes y marca:** logo y capturas originales 223-2 / 223-735, mismos bytes que v22, sin recreaciones. Sujeto, posición y recorte corresponden a la referencia. La captura JPEG de la UI muestra más compresión que el PNG fuente; los archivos originales del proyecto y el PDF conservan su resolución.
- **Texto:** «Ejercicio Sodimac», «Diagnóstico y propuesta de diseño» y «App iOS Chile» conservados. Marca sin «/ Ejercicio UX Lead» solo en portada; navegación y contador de 18 slides presentes.

## Comportamiento y alcance

- 1440 × 960 y 390 × 844 sin desbordes horizontales ni imágenes rotas observadas. Móvil apila texto y arte, con el texto legible.
- Anterior/Siguiente y apertura/cierre del índice comprobados; la firma anterior vuelve en slide 2 a 1440 px. Override de viewport retirado y portada local abierta.
- Consola observada sin avisos ni errores. Sintaxis JS correcta. Detector sin hallazgos primarios; avisos de tokens/tamaños no bloqueantes documentados en el registro de verificación.
- PDF: 18 páginas, comprobación automática sin texto fuera de página; portada renderizada con Poppler y revisada en `review/cover-20261130-v23/portada-pdf-lime.png`. Conserva la composición en 16:9 sin controles del navegador, como el respaldo previo.
- 201 archivos de v22 sin cambios; `slides-data.js`, estilos base, notas, prototipo y todas las capturas de referencia idénticos. El renderer cambia solo la rama de portada y el estado de su firma. Ver `source/cover-preservation-2026-11-30.json`.
- No se reejecutó el recorrido completo del prototipo: sus archivos conservan los bytes de v22. No se leyó ni editó Figma en este ajuste.

## Cierre

- [x] Comparación completa y detalles del estado final.
- [x] Ajustes P2 corregidos y capturados otra vez.
- [x] Escritorio, móvil, navegación y consola revisados.
- [x] PDF exportado y portada revisada.
- [x] Sin pendientes P0/P1/P2; diferencias P3 de rasterización aceptadas para esta entrega.
