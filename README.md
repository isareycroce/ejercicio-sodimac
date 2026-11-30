# Ejercicio Sodimac · Presentación y prototipo

Presentación: https://isareycroce.github.io/ejercicio-sodimac/

Prototipo: https://isareycroce.github.io/ejercicio-sodimac/prototipo.html

PDF: https://isareycroce.github.io/ejercicio-sodimac/Presentacion-Sodimac.pdf

ZIP: https://isareycroce.github.io/ejercicio-sodimac/ejercicio-sodimac.zip

Proyecto estático preparado para GitHub Pages y uso local. No necesita compilación ni paquetes para funcionar. Todas las imágenes, iconos y fuentes se incluyen en la carpeta.

## Abrir en local

En Mac, haz doble clic en `Abrir presentación.command`. Se abrirá el navegador y una terminal con el servidor local. Mantén esa terminal abierta mientras presentas.

También puedes abrir una terminal en esta carpeta y ejecutar:

```sh
python3 scripts/serve.py
```

Después abre [la presentación](http://localhost:4173/) o [el prototipo](http://localhost:4173/prototipo.html). Para otro puerto: `python3 scripts/serve.py 8080`.

También puedes abrir `index.html` directamente para revisar el contenido. Usa el servidor para las notas sincronizadas y el comportamiento completo entre ventanas.

## Presentar

El prototipo se ajusta automáticamente al alto disponible para que se vea el teléfono completo, también en móvil.

La presentación tiene 18 diapositivas y un tiempo previsto de 40 minutos. Usa las flechas del teclado o Anterior/Siguiente. El índice agrupa las diapositivas por capítulos y permite ir a cualquier sección. I abre el índice, N abre las notas y F activa pantalla completa.

El acceso a Notas está oculto en la barra superior por pedido de Isabel del 30 de noviembre. La tecla N conserva la ventana aparte con los puntos para exponer, el tiempo previsto y el siguiente título. Comparte sólo la ventana de la presentación. Los controles de las notas también avanzan el deck.

Las capturas se amplían al seleccionarlas. Los enlaces de respaldo llevan al diagnóstico y diseño fuente en Figma. La última diapositiva incluye la demo y permite abrirla a mayor tamaño.

## Probar la demo

El selector ofrece tres contextos de regreso con sus personas: Camila · Diseño y decoración, Diego · Compras cotidianas y Matías · Construcción y oficio. También incluye Diego · Black Friday y las entradas Camila · Modo Tienda · Push/Home. El acceso «Primer ingreso» está oculto del selector por pedido de Isabel. Reiniciar recorrido conserva la vuelta al estado inicial. El selector está en el prototipo completo. El cierre de la presentación conserva solo el enlace para abrirlo.

Recorrido principal: Crear cuenta con correo, completar datos, elegir una intención y seleccionar intereses. El nuevo Home no atribuye historial al primer ingreso. Los casos de regreso conservan las listas y visitados ilustrativos del diseño.

El prototipo sólo usa pantallas de la página Flujo final de Figma. Los paneles auxiliares de carro, listas, búsqueda, categorías, dirección, cuenta y detalle genérico se retiraron. Los controles que no tienen una pantalla de destino en ese diseño no abren vistas adicionales.

Modo Tienda comienza en la notificación push. Al abrirla se llega directamente al mapa; el banner del Home lleva al mismo destino. Escanear abre la pantalla de cámara y su CTA abre la ficha SPAX. El mapa y la cámara son ilustrativos; las fotos y los datos de las cuatro cards y de la ficha corresponden al estado vivo leído de Figma. El prototipo no conecta cuentas, pagos, cámara, stock ni servicios de Sodimac. No guarda la contraseña ni envía formularios.

Modo Tienda proactivo es P1 por decisión de Isabel del 29 de noviembre. La presentación conserva cinco iniciativas y el comparador queda sexto solo en Figma. Las hipótesis de impacto siguen pendientes de medición.

## Publicar después en GitHub Pages

1. Crea un repositorio y coloca **el contenido de esta carpeta en la raíz**. Incluye la carpeta oculta `.github` y el archivo `.nojekyll`.
2. En el repositorio, abre Settings, Pages y elige **GitHub Actions** como fuente.
3. Sube los archivos a la rama `main`. El workflow `pages.yml` publica el sitio completo.
4. Cuando termine, el enlace de Pages abrirá la presentación. El prototipo estará en `prototipo.html` bajo ese mismo enlace.

Las rutas son relativas, por lo que funcionan también en `usuario.github.io/nombre-del-repositorio/`. El sitio no depende de un dominio ni contiene un ID de repositorio. Esta entrega no crea un repositorio ni publica contenido.

El workflow sigue el esquema estático de la [documentación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Si prefieres publicar desde una rama, selecciona `main` y `/ (root)` en Pages. El proyecto también funciona con ese método y no necesita ejecutar el workflow.

## Editar

- `slides-data.js`: contenido, fuentes, notas y duración de cada diapositiva.
- `presentation.js`, `presentation.css` y `storytelling.css`: composición y controles del relato.
- `prototype.js`, `prototype.css` y `prototype-current.css`: estados, interacciones y diseño de la demo.
- `assets-map.js`: correspondencia entre los hashes Figma y los recursos locales.
- `assets/references/`: capturas del Figma final para la presentación y verificación.
- `source/`: lectura de los nodos que sustentan la implementación.

La demo está construida en HTML. Las capturas completas sólo se usan como evidencia y material de exposición.

## Respaldo y verificación

La revisión del 29 de noviembre aplica los ajustes finales de Isabel: 18 diapositivas, una por metodología, MVP de Modo Tienda, FTU como siguiente paso y cuatro escenarios animados. Todas las cards de producto del prototipo alternan oferta y Envío Plus+, también en el feed y Black Friday. Cada mensaje permanece 5 segundos y cambia de arriba abajo en 0,3 segundos. Los espacios de video reproducen automáticamente un clip local sin sonido y en loop, sin controles ni superposiciones; se detienen al salir de vista o al ocultar la pestaña. Crédito del clip ilustrativo en `assets/videos/SOURCES.md`.

La corrección v14 usa la navbar plana con Carrito azul de Isabel y recupera del Figma vivo los pesos de títulos, columnas, fotos y espacios del feed. Se verificaron los tres perfiles, Black Friday, Home y recorrido de Modo Tienda, registro/intereses, tamaño móvil y demo embebida. Ver `source/prototype-fidelity-verification-2026-11-29.json`. Los registros anteriores conservan su fecha y alcance histórico, incluido `source/prototype-motion-2026-11-29.json`; sus controles de video fueron retirados en v14.


`Presentacion-Sodimac.pdf` contiene el mismo relato en 18 páginas 16:9. La interacción se conserva en HTML.

La revisión de redacción del 28 de noviembre actualiza las 24 diapositivas y sus notas. La portada es «Ejercicio Sodimac · Diagnóstico y propuesta de diseño». Se verificaron escritorio, pantalla intermedia, móvil y PDF; el alcance está en `source/REVISION.md` y `source/editorial-verification.json`.

La última verificación comprueba ingreso e intereses, contextos de Home, entradas push/banner hacia el mapa, escáner, ficha, regresos y ausencia de pantallas ajenas a la página. Registros: `source/prototype-flow-verification.json` y `source/presentation-verification.json`. `source/verification.json` conserva la comprobación histórica anterior, que incluía paneles ya retirados. Las capturas de QA se conservan en `review/` y se excluyen del paquete y la publicación.

Los scripts `scripts/qa.cjs` y `scripts/export-pdf.cjs` son opcionales para repetir pruebas y exportar. Requieren Node.js y Playwright instalado en el entorno de desarrollo. La presentación entregada no depende de ellos.

## Fuentes y alcance

Figma fuente: [Ejercicio Sodimac](https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=12-874). Lectura del 29 de noviembre de 2026. Se conservaron los recursos y textos vigentes en esa lectura. El HTML de la prueba técnica aporta el lenguaje visual de la presentación.

Las métricas del relato son objetivos e hipótesis pendientes de línea base y validación. El recorrido observado corresponde a la app iOS Chile; las reseñas y el benchmark conservan sus límites de mercado y evidencia.

Lato se distribuye bajo SIL Open Font License, incluida en `assets/fonts/OFL.txt`. Los iconos Lucide reutilizados conservan sus avisos ISC en `icons.js`. Las fotografías e ilustraciones provienen del archivo de trabajo y se relacionan con sus nodos en `assets/ASSETS.json`; los recursos generados son referenciales, no SKU comprobados.

La presentación incorpora una revisión de diseño y storytelling con Impeccable: composiciones específicas para hallazgos, elección de Home y validación; tabla de iniciativas adaptada a móvil; IA dentro del proceso y cierre directo hacia el prototipo. El detalle de cambios y verificación está en `source/PRESENTACION_REVISION_IMPECCABLE.md`.

## Navegación y escáner · 29 de noviembre

La versión v15 incorpora las dos actualizaciones de Isabel: Carrito azul al centro de la barra inferior y acceso a Escanear junto al buscador. El acceso abre la cámara existente del prototipo y su CTA llega a la ficha. Se actualizaron seis capturas desde Figma y el PDF de 18 páginas. Recursos y referencias usan la versión 20261129-15. Ver source/prototype-navigation-2026-11-29.json.

## Enlaces y cuerpo de slide 8 · 29 de noviembre

La versión v16 deja los títulos de criterios sin enlace ni hover. Los cinco enlaces se conservan al final de cada bloque; los dos de P1 quedan lado a lado. Todos los textos de cuerpo de esa slide usan 15 px, incluida introducción y bajada, también en móvil y PDF. Las notas describen la nueva ubicación de los enlaces. PDF de 18 páginas y ZIP actualizados. Ver source/slide8-links-2026-11-29.json.

## Card de ingreso a Modo Tienda · 29 de noviembre

Todos los Homes del prototipo incluyen la card elegida por Isabel: «Te acompañamos en la tienda», con la ilustración original y el encuadre de Figma. «Ingresa al Modo tienda» abre el mapa; desde allí funcionan Escanear, la ficha y los regresos al Home de origen. Comprobado en los cinco contextos, primer ingreso como invitado, móvil de 390 × 844 y demo embebida, sin errores de consola ni imágenes rotas observadas. Los recursos del prototipo usan la clave de caché 20261129-16.

Fuente y geometría: source/figma-store-invite-2026-11-29.json. Recorridos y medidas observadas en Chrome: source/prototype-store-invite-2026-11-29.json. Se conserva el resto de la presentación y el PDF; esta actualización corresponde al prototipo interactivo.

## Modo Tienda vigente · 30 de noviembre

La revisión del 30/11 sincroniza las seis vistas actuales de la sección final de Modo Tienda. Búsqueda, cámara y ficha usan el encabezado con «Cambiar» y «Más»; Más abre el menú de Ayuda, Servicios y Códigos de pago. Se conserva el alcance de la página 12:874: no se añaden el selector de tienda ni los destinos que siguen solo en Ideación. El mapa usa su área original de 354 × 354. Se renovaron las capturas y se verificaron las fotos originales, sin generar imágenes. Probados entrada por push/banner, escáner/ficha, retorno al Home, apertura/cierre de Más, foco y móvil 390 × 844. Recursos del prototipo versionados a 20261130-1. Ver source/figma-store-current-2026-11-30.json y source/prototype-store-current-2026-11-30.json.

## Correcciones de presentación y ficha · 30 de noviembre

La versión v20 aplica los ajustes pedidos por Isabel. La ficha de Modo Tienda coincide con la lectura viva de 319:4146: foto de 378 × 222, separación de 32 px antes del contenido, tipografía, bloque de ubicación y acciones fijas. Se conserva la foto original, comprobada byte a byte, y se descargaron los tres iconos originales de la ficha. El aviso superior del Home 291:3206 usa el botón blanco con borde del diseño final, como excepción explícita, y conserva su acceso al mapa.

La slide 3 reúne el texto completo de la bajada y coloca cada fuente debajo de su párrafo. Se retiró la recomendación del 15–20% de la slide 8 y sus notas. El orden final es 14 Arquitectura del Home, 15 Flujo de registro e intereses y 16 Cuatro escenarios de personalización. Arquitectura usa «Home actual» y no muestra fuentes; el flujo conserva solo «ver flujo completo» hacia la página 12:874. La slide 17 tampoco muestra fuentes.

Chrome comprobó el contenido, los enlaces, el orden, el ingreso desde el aviso, la ficha y los regresos. En móvil de 390 × 844, la ficha y las acciones caben en el teléfono. PDF de 18 páginas y ZIP actualizados; recursos con versión 20261130-20. Fuentes: source/figma-requested-corrections-2026-11-30.json. Verificación: source/requested-corrections-2026-11-30.json. Figma y las tablas no se editaron.

## Productos reales y publicidades por perfil · 30 de noviembre

La versión v21 aplica el pedido de Isabel solo al prototipo. Sobre el primer pin del feed se suma una segunda publicidad; al final de la columna derecha se añade otra card de producto. Cada perfil tiene dos visitados y tres productos en el feed, todos diferentes. Los tres perfiles reúnen quince SKU distintos del catálogo público de Sodimac Chile, con fotos oficiales, nombres reconocibles y precios de internet sin condición CMR observados el 30/11/2026. Se retiraron las rebajas ficticias de las cards de Black Friday; las etiquetas muestran el descuento publicado o «Precio online» cuando no hay descuento. El beneficio animado de Envío Plus+ conserva el carácter demostrativo del prototipo.

Los videos y sus portadas corresponden a los intereses de cada perfil: cocina y decoración; organización y jardín; herramientas y terminaciones. Son seis clips distintos de Pexels y seis portadas extraídas de esos mismos clips. Dos publicidades por Home, con autoplay, sin sonido, en loop, sin controles y con pausa fuera de vista. Black Friday usa los videos de organización y jardín de Diego; Home Tienda usa los de decoración. Son publicidades simuladas, sin atribuir campañas reales de Sodimac.

Chrome comprobó los tres perfiles, Black Friday, Home Tienda y primer ingreso como invitado: sin SKU repetidos dentro del Home ni imágenes rotas observadas. Se verificaron reproducción, pausa fuera de vista y teléfono completo en móvil 390 × 844. Sintaxis correcta y detector sin hallazgos. Recursos 20261130-21, ZIP actualizado. Las slides, sus capturas y el PDF conservan los hashes de v20; Figma no se editó. Este cambio de contenido del prototipo no sincroniza ni amplía el diseño de Figma.

Fuentes y verificación: source/catalog-products-2026-11-30.json, source/feed-media-2026-11-30.json, assets/videos/SOURCES.md y source/feed-verification-2026-11-30.json.

## CTA de códigos de pago · 30 de noviembre

La versión v22 aplica el pedido de Isabel a la ficha de Modo Tienda. El CTA ahora dice «Agregar a códigos de pago» y usa el icono original de escáner de Figma, blanco y de 18 × 18. Conserva 378 × 44, tipografía y color. El prototipo agrega el producto a un estado local de códigos de pago y confirma «Agregado a códigos de pago»; es una simulación, sin generar códigos reales.

En Figma se actualizaron las dos fichas donde estaba ese CTA: final 319:4146 / botón 319:4194 e Ideación 552:2258 / botón 552:2279. También cambió la confirmación de ambas. Se conserva el componente compartido Final/CTA, sus estilos, variables, dimensiones y reacciones; el icono maestro original y los CTAs de compra online siguen intactos. La referencia local 319-4146.png se renovó desde la pantalla final. La copia anterior se conserva en docs/memoria/snapshots/2026-11-30-v22-ficha-antes.png, fuera de esta carpeta.

Chrome verificó texto, icono, confirmación y móvil 390 × 844, sin recortes, imágenes rotas ni errores observados. Detector sin hallazgos y sintaxis correcta. Recursos 20261130-22 y ZIP actualizados. Se conserva el feed de v21 y el relato/PDF vigente. Ver source/figma-payment-code-cta-2026-11-30.json y source/payment-code-cta-verification-2026-11-30.json.

## Portada según captura de Isabel · 30 de noviembre

La versión v23 ajusta solo la composición de la slide 1 a la referencia enviada a las 13:08: marca sin subtítulo en la cabecera, título en una línea, bajada y contexto a la izquierda, bloque verde hasta el pie y dos teléfonos rectos superpuestos con recorte inferior. Por indicación posterior de Isabel, el fondo usa el mismo `var(--lime)` del resto de la presentación. Se reutilizan los recursos existentes y se conserva el contenido de las 18 slides y el prototipo v22.

Comparación visual normalizada a 1017 × 556, comprobaciones en escritorio 1440 × 960 y móvil 390 × 844, navegación Anterior/Siguiente e índice, sin desbordes horizontales, imágenes rotas o avisos/errores de consola observados. PDF de 18 páginas reexportado, sin texto fuera de página y portada renderizada y revisada. ZIP actualizado. Recursos de presentación 20261130-23; prototipo 20261130-22. Ver `design-qa.md` y `source/cover-verification-2026-11-30.json`. Entrega local, sin cambios de Figma.

## Accesos de presentación y casos · 30 de noviembre

La versión v24 oculta Notas de la barra superior y Primer ingreso del selector de casos. Los seis CTAs muestran la persona correspondiente: Camila en decoración y Modo Tienda, Diego en compras cotidianas y Black Friday, Matías en construcción y oficio. Se conservan la tecla N para notas y Reiniciar recorrido para volver al inicio. Comprobados seis destinos, estado activo y móvil sin desbordes horizontales; consola sin avisos/errores observados. Contenido de slides, portada con --lime, pantallas del prototipo y PDF v23 conservados. Recursos 20261130-24. Ver source/controls-verification-2026-11-30.json.

## Texto de Journey de compra · 30 de noviembre

La versión v25 aplica los dos comentarios de Isabel en la slide 5. «Qué hice» termina en «entrega y pago»; «Qué obtuve» usa «recorridos confusos». La observación posterior sobre el pago se conserva. Resto del contenido, fuentes, notas, estilos y prototipo sin cambios. Textos comprobados en navegador, PDF de 18 páginas actualizado sin texto fuera de página y slide 5 renderizada y revisada. Recursos de presentación 20261130-25; prototipo 20261130-24. Ver source/journey-copy-verification-2026-11-30.json.

## Espacio y bajada de priorización · 30 de noviembre

La versión v28 reparte las dos filas de la slide 8 en el alto disponible y equilibra sus márgenes. Su bajada usa el mismo tamaño general de las otras slides; los criterios conservan 15 px. Verificados 847 × 803, 1280 × 720 y móvil 390 × 844, cinco enlaces y PDF de 18 páginas sin texto fuera de página. Textos, notas y prototipo conservados. Recursos de presentación 20261130-28 y prototipo 20261130-24. Ver source/priority-layout-verification-2026-11-30.json.

## Productos de Sigue tu compra en Figma · 30 de noviembre

La versión v30 corrige el Home de Camila 223:120 usado en las slides 15 y 16. Sus dos cards muestran Silla Windsor de madera ($39.990, 33% OFF) y Mesa lateral Bruges blanca ($9.990, 23% OFF), con las mismas fotos y datos que ya usa el prototipo. Son los precios de internet del catálogo documentado el 30/11. Se mantienen las instancias, dimensiones 187 × 273, foto 171 × 128 en FIT, Lato y variables; el maestro de card conserva sus defaults. El segundo beneficio usa el estilo de descuento existente. Se eliminaron los dos frames temporales usados para importar fotos.

Se renovó la referencia 223-120.png desde el Figma vivo a 402 × 2151; la copia local anterior tenía 2266 px e incluía la card de ingreso antigua. El tamaño vivo de 2151 px se conserva en Figma. Los otros módulos mantienen su firma de propiedades fuera de las dos cards. Se conservó la nueva leyenda «Ver contenido acorde a la selección previa». Navegador comprobado en flujo y escenarios, PDF de 18 páginas y sus páginas 15/16 revisadas. Contenido, prototipo y otras 18 referencias idénticos al estado anterior. Recursos de presentación 20261130-30; prototipo 20261130-24. Ver source/figma-decoration-products-2026-11-30.json y source/decoration-products-verification-2026-11-30.json.

## Homologación completa de cards · 30 de noviembre

La versión v33 completa la homologación de 38 cards en los siete Homes de Flujo final: cinco en cada perfil regular y en Modo Tienda; seis en cada variante Black Friday. Se comprobaron fotos, nombres, precios, beneficios, Lato y cero SKU repetidos dentro de cada Home. Camila, Diego y Matías suman quince SKU distintos; las variantes de un mismo contexto comparten catálogo. Los datos siguen siendo los del catálogo documentado el 30/11, sin nueva validación de precio o stock.

Las tres cards heredadas adicionales no persistían completas. Se resolvió solo en Flujo final: sus tres contenedores Home son ahora frames editables y todas las cards siguen siendo instancias de 219:22579. Se insertaron directamente las instancias 653:2812, 653:2834 y 653:2856, con la página de destino activa, y se comprobó su persistencia en otra llamada. No se editó el componente compartido ni las exploraciones históricas. Se corrigieron diez textos residuales en SF Pro a Lato. Los píxeles de la región superior de los tres Homes (402 × 780) coinciden exactamente con la captura viva anterior. La foto de cuñas se conserva en PNG para Figma, con los mismos píxeles que el WebP original.

Cinco referencias renovadas, manifest de imágenes actualizado y caché de presentación 20261130-33. El banner centrado de v32 se conserva; prototipo JS 20261130-24 y CSS vigente 20261130-32. Navegador: cinco casos sin duplicados, todas las fotos cargadas, presentación sin desborde horizontal y sin avisos/errores de consola observados. PDF de 18 páginas actualizado: textos de todas las páginas iguales al PDF anterior, sin texto fuera de página; renders 1, 14, 15, 16 y 18 revisados. Ver source/homes-final-cards-2026-11-30-v33.json y source/homes-consistency-2026-11-30-v33.json. Los archivos marcados intermediate_invalidated conservan lecturas intermedias, no el estado final. ZIP actualizado para entrega local.
