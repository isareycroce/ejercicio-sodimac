# Presentación del ejercicio Sodimac

## Platform
web

## Stack
HTML, CSS y JavaScript sin dependencias de ejecución ni compilación. Fuentes, fotografías, ilustraciones e iconos locales. Rutas relativas y workflow estático preparados para GitHub Pages; esta entrega permanece local, sin repositorio creado ni publicación.

## Users
Isabel presenta su ejercicio UX Lead al equipo de Sodimac en una exposición de 40 minutos y una conversación posterior. El equipo puede revisar las fuentes del diagnóstico y probar la propuesta.

## Product Purpose
Conectar diagnóstico, priorización, propuesta de Home y medición de impacto en un relato navegable que termina en una demo HTML. La presentación usa el modo Read/Experience; el prototipo, Operate.

## Capabilities and Constraints

- Presentación de 18 diapositivas, con duración prevista total de 40 minutos, navegación con teclado, índice, notas en otra ventana, fuentes enlazadas, imágenes ampliables y PDF de respaldo de 18 páginas. El tiempo es una pauta de exposición, no un tiempo medido de uso.
- Prototipo móvil de referencia 402 × 874, implementado con HTML y recursos individuales. Las capturas completas de `assets/references/` sirven para exponer y contrastar; la demo no usa capturas completas como interfaz clicable.
- Primer ingreso: bienvenida, formulario local, intención e intereses. El Home nuevo no precarga dirección, proyectos ni visitados. La actividad de la propia sesión puede alimentar esos módulos.
- Tres contextos de regreso: Diseño y decoración, Compras cotidianas y Construcción y oficio. Sus listas, productos, dirección y actividad son ilustrativos, tomados del diseño fuente.
- Sólo pantallas existentes en la página 12:874, Flujo final. Se retiraron los paneles auxiliares de producto, carro, cantidades, listas, categorías, búsqueda, dirección, mensajes y cuenta. Los controles sin pantalla de destino conservan su aspecto con aria-disabled; no abren nuevas vistas.
- Black Friday es un escenario de personalización. Modo Tienda proactivo es P1 por decisión de Isabel del 29/11/2026. El prototipo representa su MVP sin validar impacto o eficacia comercial.
- Modo Tienda comienza en la push 291:3177. Tanto la push como el banner del Home 291:3206 llevan directamente al mapa 319:3919, sin bienvenida intermedia. Escanear abre 427:5864 y su CTA lleva a la ficha 319:4146. Se usan las cuatro fotos SPAX vigentes, la planta arquitectónica exportada del nodo vivo 319:3992 y los datos de la ficha SPAX 4 × 40 mm / 400 unidades / SKU 6489702 / $26.590 vistos en Figma. No se verifican de nuevo catálogo, precio o stock. Pasillo, estante y distribución siguen siendo ilustrativos; no hay Google Maps conectado.
- El escaneo reutiliza la escena contextual SPAX en mano vigente en Figma, con la máscara, textos y CTA en HTML y las guías SVG. No solicita cámara ni reconoce códigos. El escáner ya existe en la app; esta simulación no modifica el alcance del diagnóstico. Las confirmaciones de agregar y guardar corresponden a los estados de la ficha de Figma.
- No hay autenticación, pagos, inventario, cámara ni servicios Sodimac conectados. Los formularios no envían datos y la contraseña no se guarda. No se añaden checkout, calculadora ni contratación de mano de obra.
- Los hechos observados, relatos de usuarios, inferencias y supuestos conservan su alcance. Las métricas son hipótesis y objetivos pendientes de línea base y validación, no resultados medidos.

## Brand Commitments
Presentación: lenguaje visual del HTML de la consigna, fondo #f5f5f7, tinta #1c1c24 y acento lima #add500. Composición editorial con lectura amplia, tablas y capturas vinculadas a la evidencia.

Demo: Figma final vigente leído el 29/11/2026, Lato local 400/600/700/900, fondo #f4f5f6, blanco y azul funcional #0057a8. Conservar arquitectura, contenido, orden del feed, recursos y ajustes manuales de Isabel. La selección negra de intereses, los círculos vacíos, la navbar plana con Carrito central azul y las acciones fijas de la ficha son parte de esa fidelidad. No se rediseña Figma.

## Build
Sin compilación. En Mac, abrir `Abrir presentación.command`; también se puede ejecutar `python3 scripts/serve.py`. `index.html` abre directamente para revisar contenido; el servidor permite las notas sincronizadas entre ventanas. El README contiene el inicio, las rutas y la preparación de GitHub Pages.

`source/figma-*.json` conserva geometría y textos de los nodos fuente; `assets/references/` conserva las capturas. `assets/ASSETS.json` relaciona los recursos con nodos y claves de Figma; algunos PNG son recortes exportados y esas claves no son hashes de los bytes locales. La lectura actual está en `source/figma-store-current-2026-11-28.json`. El mapa vigente se exportó a `assets/store-map-current.png`; la cámara usa el recurso exacto con hash 45b0d1d1b17159a965c1a07e9fdb87a2f7195b30. Las capturas de pantalla completas se conservan como referencias, sin usarlas como interfaz.

La verificación registrada en `review/qa-results.json` cubre 24 diapositivas, 40 minutos previstos, navegación y estados de la demo, sin errores de navegador, imágenes rotas ni desborde horizontal en las vistas revisadas. Se revisaron escritorio 1440 y móvil 390. La revisión independiente completa pidió siete correcciones; una disposición posterior «ship» confirmó su resolución. Esa disposición cubre las siete correcciones y no equivale a otra revisión completa ni a aprobación de Isabel.

La comprobación posterior de alcance está en `source/prototype-flow-verification.json`: entradas por push y Home, navegación mapa/escáner/ficha, regresos, ausencia de paneles auxiliares y pertenencia de cada pantalla a la página indicada. La presentación y su PDF se vuelven a verificar en `source/presentation-verification.json`. Los recorridos de carro y paneles del registro inicial son antecedentes de la versión anterior, ya retirados.

La revisión posterior con Impeccable refinó sólo la presentación: jerarquía, composiciones por tipo de mensaje, lectura móvil de iniciativas, detalles ampliables y orden del relato. Conserva los 24 títulos, fuentes, prioridades y 40 minutos. IA acompaña el proceso de diseño; la medición y el plan de validación preceden al prototipo. La implementación del teléfono se conservó sin cambios. Ver `source/PRESENTACION_REVISION_IMPECCABLE.md`.

## Ajustes finales del 29 de noviembre

El relato conserva 18 diapositivas y 40 minutos previstos. Metodologías separadas y ordenadas: Zero User, Journey, benchmark y voz del usuario. Home y MVP de Modo Tienda estructuran la propuesta; FTU se propone como siguiente paso. La portada conserva teléfonos rectos superpuestos. Los cuatro escenarios conectan intereses con Home mediante animación. Todas las cards de producto alternan oferta y Envío Plus+ con 5 segundos de permanencia y 0,3 segundos de transición vertical. Las animaciones se detienen fuera de vista y admiten movimiento reducido. El cierre incluye un único CTA al prototipo completo. La documentación y verificaciones del 28 son antecedentes del estado anterior.

Los espacios de video de los Homes usan un clip local ilustrativo de Pexels: autoplay inline, sin sonido, en loop y sin controles, duración, progreso ni etiquetas superpuestas, según la corrección posterior de Isabel. La reproducción empieza al entrar en vista y se pausa al salir o al ocultarse el documento. El clip no representa una campaña real de Sodimac; procedencia y licencia en `assets/videos/SOURCES.md`.

La corrección v14 sincroniza la navbar Carrito de 497:1177 y recupera la tipografía y distribución del feed desde el Figma vivo. Las 22 cards conservan la animación oferta/envío solicitada previamente. Su verificación está en `source/prototype-fidelity-verification-2026-11-29.json`; la lectura fuente, en `source/prototype-figma-corrections-2026-11-29.json`. Las propuestas de invitación quedaban fuera del HTML en esa versión; la card elegida posteriormente se incorpora según el apartado siguiente.

El ajuste v10 añade hover a los títulos de priorización, alinea las cuatro pantallas con sus textos y retira el CTA de pausa por pedido de Isabel. El teléfono se escala según el alto real disponible en la demo completa y embebida; se verificó completo en escritorio, una ventana de 500 px de alto y móvil.

## Navegación y escáner · 29 de noviembre

Carrito se mantiene al centro de la navegación inferior y el escáner ocupa el acceso junto al buscador en todos los Homes. Este acceso abre la cámara simulada existente y su CTA lleva a la ficha SPAX; no pide permisos de cámara. Ambas ubicaciones se reflejan en las pantallas exportadas del Figma final, en la presentación y en el PDF. Se conserva la propuesta de Ideación con Cambiar tienda, Ayuda, Servicios y Códigos de pago fuera de esta entrega. Ver source/prototype-navigation-2026-11-29.json.

## Enlaces y cuerpo de slide 8 · 29 de noviembre

La versión v16 deja los títulos de criterios sin enlace ni hover. Los cinco enlaces se conservan al final de cada bloque; los dos de P1 quedan lado a lado. Todos los textos de cuerpo de esa slide usan 15 px, incluida introducción y bajada, también en móvil y PDF. Las notas describen la nueva ubicación de los enlaces. PDF de 18 páginas y ZIP actualizados. Ver source/slide8-links-2026-11-29.json.

## Card de ingreso aprobada · 29 de noviembre

Isabel pidió sincronizar en el prototipo la card ya elegida en Figma. Todos los Homes usan el mismo componente HTML con los textos, imagen, encuadre, colores y medidas de 566:1183. Su CTA lleva directamente al mapa de Modo Tienda. Volver conserva el Home de origen y su perfil; se verificaron también el recorrido de escáner/ficha, primer ingreso como invitado, móvil y demo embebida. El escáner del encabezado, la navbar Carrito, el feed, las animaciones de tags y el video sin controles se conservan. Las propuestas de Cambiar tienda y accesos adicionales de Ideación siguen fuera de este prototipo.

## Modo Tienda vigente · 30 de noviembre

La revisión del 30/11 sincroniza las seis vistas actuales de la sección final de Modo Tienda. Búsqueda, cámara y ficha usan el encabezado con «Cambiar» y «Más»; Más abre el menú de Ayuda, Servicios y Códigos de pago. Se conserva el alcance de la página 12:874: no se añaden el selector de tienda ni los destinos que siguen solo en Ideación. El mapa usa su área original de 354 × 354. Se renovaron las capturas y se verificaron las fotos originales, sin generar imágenes. Probados entrada por push/banner, escáner/ficha, retorno al Home, apertura/cierre de Más, foco y móvil 390 × 844. Recursos del prototipo versionados a 20261130-1. Ver source/figma-store-current-2026-11-30.json y source/prototype-store-current-2026-11-30.json.
