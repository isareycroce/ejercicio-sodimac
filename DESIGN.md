---
name: "Sodimac · Presentación y prototipo"
description: "Relato editorial del ejercicio y demo fiel al Figma final."
colors:
  deck-paper: "#f5f5f7"
  deck-ink: "#1c1c24"
  deck-muted: "#64646e"
  deck-line: "#d9d9df"
  deck-lime: "#add500"
  deck-soft-lime: "#e9f0c5"
  app-ink: "#191c1f"
  app-muted: "#666b74"
  app-bg: "#f4f5f6"
  app-surface: "#ffffff"
  app-line: "#dce0e5"
  app-blue: "#0057a8"
  app-blue-hover: "#00498e"
  app-soft-blue: "#eaf3fe"
  store-invite-surface: "#edf4fc"
  store-invite-ink: "#17191c"
  store-invite-muted: "#62666d"
  store-invite-line: "#dfe2e6"
typography:
  deck-display:
    fontFamily: "Lato, -apple-system, sans-serif"
    fontSize: "clamp(46px, 4.8vw, 72px)"
    fontWeight: 700
    lineHeight: 1.035
    letterSpacing: "-0.015em"
  deck-headline:
    fontFamily: "Lato, -apple-system, sans-serif"
    fontSize: "clamp(32px, 3.2vw, 48px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  deck-body:
    fontFamily: "Lato, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  app-headline:
    fontFamily: "Lato, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: "36px"
    letterSpacing: "0"
  app-title:
    fontFamily: "Lato, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "20px"
  app-body:
    fontFamily: "Lato, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "21px"
  app-button:
    fontFamily: "Lato, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
  app-label:
    fontFamily: "Lato, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "17px"
  app-footer:
    fontFamily: "Lato, sans-serif"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: "12px"
rounded:
  card: "8px"
  soft: "12px"
  interest: "16px"
  sheet: "20px 20px 0 0"
  device: "32px"
spacing:
  compact: "8px"
  control: "12px"
  content: "16px"
  section: "24px"
  home-module: "24px"
  store-section: "32px"
components:
  app-button-primary:
    backgroundColor: "{colors.app-blue}"
    textColor: "{colors.app-surface}"
    typography: "{typography.app-button}"
    rounded: "{rounded.card}"
    padding: "11px 12px"
    width: "100%"
  app-button-primary-hover:
    backgroundColor: "{colors.app-blue-hover}"
  app-button-secondary:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-ink}"
    typography: "{typography.app-button}"
    rounded: "{rounded.card}"
    padding: "11px 12px"
    width: "100%"
  app-field:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-ink}"
    rounded: "{rounded.card}"
    padding: "14px 16px"
    height: "52px"
    width: "100%"
  app-product-card:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-ink}"
    rounded: "{rounded.card}"
    padding: "8px"
  app-bottom-navigation:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-ink}"
    typography: "{typography.app-footer}"
    padding: "12px 8px 22px"
    height: "90px"
    width: "100%"
  app-bottom-navigation-dark:
    backgroundColor: "{colors.app-ink}"
    textColor: "{colors.app-bg}"
  app-interest-selected:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-ink}"
    rounded: "{rounded.interest}"
    height: "158px"
  deck-demo-link:
    backgroundColor: "{colors.deck-ink}"
    textColor: "{colors.app-surface}"
    rounded: "7px"
    padding: "11px 16px"
  deck-case-active:
    backgroundColor: "{colors.deck-ink}"
    textColor: "{colors.app-surface}"
    rounded: "6px"
    padding: "8px 12px"
---

# Design System: Sodimac · Presentación y prototipo

## Overview

**Creative North Star: "Del diagnóstico al Home"**

La presentación toma el lenguaje visual del HTML de la consigna: papel gris, tinta oscura, lima y lectura amplia. Su modo Read/Experience combina relato, fuentes, tablas y pantallas ampliables. El ritmo editorial da espacio a una decisión por diapositiva; la portada usa las pantallas del producto como evidencia visual.

El prototipo tiene modo Operate y conserva el mundo visual del Figma final leído el 29 de noviembre de 2026: Lato, superficies claras, fotografías, ilustraciones originales y azul para acciones funcionales. Los controles de la exposición pertenecen al marco de la demo; dentro del teléfono manda el diseño fuente. La implementación no modifica Figma.

**Key Characteristics:**
- Relato editorial claro y fuentes consultables.
- Demo móvil con recursos y estados fieles al diseño final.
- Dos paletas por contexto, con Lato local compartida.
- Interacciones y datos ilustrativos con alcance explícito.

## Colors

La lima organiza el relato; el azul orienta las acciones del prototipo. Los tokens del frontmatter conservan sus valores normativos.

### Primary
- **Lima de exposición** (`deck-lime`): portada, progreso y marcas del recorrido de la presentación.
- **Azul funcional** (`app-blue`): acciones primarias, ubicación, estados de producto y foco de teclado. Su variante de hover oscurece el botón primario.

### Secondary
- **Lima suave** (`deck-soft-lime`): decisiones, métricas principales y selección de la tabla.
- **Azul suave** (`app-soft-blue`): marca, banner de entrada a Modo Tienda y ubicación de producto.

### Neutral
- **Papel y tinta de exposición** (`deck-paper`, `deck-ink`): fondo y jerarquía editorial.
- **Texto y líneas de exposición** (`deck-muted`, `deck-line`): fuentes, notas, separación de filas y controles secundarios.
- **Fondo y superficie de app** (`app-bg`, `app-surface`): capas claras del Home y contenedores blancos.
- **Tinta, texto secundario y borde de app** (`app-ink`, `app-muted`, `app-line`): contenido, ayuda y delimitación funcional. La tinta también selecciona intereses y forma el marco oscuro de Black Friday.

Los pequeños acentos rojos y amarillos provienen de los recursos originales de marca, ilustraciones. Se conservan con esos assets; no se amplían a una nueva paleta de interfaz.

**The Contexto Rule.** Aplicar la paleta de exposición al relato y la paleta de app al contenido del teléfono; conservar las variantes finales de Figma dentro de cada caso.

## Typography

**Display Font:** Lato, con fallback de sistema en la presentación.
**Body Font:** Lato, con fallback sans-serif en la demo.

**Character:** Lectura directa y jerarquía por tamaño y peso. La presentación usa archivos locales Regular (400), SemiBold (600), Bold (700) y Black (900). Light (300) se reserva para la hora de la push del prototipo. La cifra de descuento utiliza Black. No hay una familia de iconos tipográficos: los iconos son SVG.

### Hierarchy
- **Display:** portada de la exposición; escala fluida amplia del token `deck-display`.
- **Headline:** títulos de diapositiva y encabezados de onboarding, con los tokens propios de cada superficie.
- **Title:** módulos de app, con `app-title`; la ficha y los saludos usan tamaños mayores según el diseño fuente.
- **Body:** relato con `deck-body`; introducciones de app con `app-body`. Las descripciones principales de fila usan 20 px en escritorio, 18 px en pantallas intermedias y móvil, y limitan su lectura hasta 68ch cuando corresponde. Las bajadas usan 20–24 px y los apoyos de contexto 17 px.
- **Label:** etiquetas, ayudas y categorías con `app-label`. La navegación inferior conserva `app-footer` por fidelidad al Figma final.

Las etiquetas de 10–12 px y los textos pequeños presentes en banners son excepciones acotadas del diseño fuente, no una pauta para reducir texto nuevo. La presentación usa fuentes pequeñas sólo para respaldo, leyendas y controles; la imagen se puede ampliar para leer detalles.

**The Escala de origen Rule.** Conservar la escala del teléfono al reproducir Figma; dar lectura amplia al relato que lo explica.

## Layout

La presentación usa un contenedor máximo de 1400 px, altura mínima ligada al viewport y márgenes porcentuales. Los títulos parten de una misma línea superior; las fuentes cierran al pie. La portada ocupa todo el ancho, con texto a la izquierda y teléfonos superpuestos sobre un bloque verde hasta el pie. Las composiciones cambian según el mensaje: tres objetivos en columnas, observaciones junto a su evidencia, tabla de iniciativas, elección comparada de Home y primer uso, proceso secuencial y fórmula de medición. Bajo 1100 px se comprimen espacios. Bajo 740 px las composiciones se apilan y la tabla de iniciativas se convierte en cinco bloques con prioridad y esfuerzo visibles; las galerías se desplazan sólo dentro de su región. La variante para alturas de hasta 800 px ajusta imágenes y texto para conservar la diapositiva en pantalla. El PDF fija páginas 16:9 de 320 × 180 mm.

El teléfono conserva una base de 402 × 874 px y se escala como unidad. La demo independiente añade una columna de controles de 290 px; bajo 740 px los controles pasan arriba. La versión embebida ocupa el viewport del iframe. El contenido del teléfono tiene scroll vertical; la navegación inferior permanece sobre su borde inferior.

En el Home, header de 171 px, gutters de 8 px y separación de módulos de 24 px. La oferta principal es de 386 × 164 px; las secundarias tienen 172 × 132 px y desplazamiento horizontal. Productos y feed usan columnas de 187 px separadas por 12 px. Los títulos de módulo usan Lato SemiBold 16/20 y dejan 8 px antes del contenido. El feed conserva el orden del Figma vivo: 16 px entre cards, fotos de inspiración de 187 × 168 con radio 16 y títulos SemiBold 13/17. Su alto es 719 px en los Homes y 1045 px en Black Friday. Las cards con tags animados conservan el espacio de 18 px de etiqueta y 4 px de margen, también donde la fuente estática no mostraba un tag, por el pedido previo de animarlas todas. La slide de entrada muestra la proporción completa de su viewport para mantener legible el Home.

Modo Tienda usa las vistas finales de push, Home con banner, mapa, escáner, ficha y menú Más. La push y el banner llevan al mapa sin pantalla intermedia. El banner mide 402 × 120 px, bajo el header de 171 px; el contenido visible del Home mide 493 px y pasa a 613 px al cerrarlo. La búsqueda usa cuatro resultados en una línea y el plano exportado ocupa 354 × 354 px, con el dibujo arquitectónico de 354 × 318 dentro de esa área. En la ficha, una zona inferior fija de 146 px contiene las acciones, y el contenido reserva ese espacio.

## Elevation & Depth

Las superficies de app son planas: el blanco, el gris y el azul suave crean separación. Las sombras sitúan el teléfono, las capturas de evidencia y los diálogos en el marco de exposición. No se extrae una sombra de card de producto porque esas cards no la usan.

### Shadow Vocabulary
- **Teléfono independiente:** `0 20px 65px #1c24351f`; marco de la demo en escritorio, retirado en la presentación móvil independiente.
- **Captura de evidencia:** `0 7px 24px #1c1c2414`; capturas de teléfono en la exposición.
- **Diálogo de exposición:** `0 12px 70px #1c1c2438`; índice, ayuda y ampliación.
- **Confirmación local:** `0 4px 20px #0002`; toast del prototipo.

La entrada de diapositivas desplaza 8 px con opacidad durante 0.3 s; progreso y toast usan transiciones breves. `prefers-reduced-motion` desactiva animaciones y transiciones.

## Shapes

Las cards de producto, botones, inputs, mapa y segmentos seleccionados usan la esquina `card`. Los contenedores de continuidad usan `soft`; la selección final de intereses usa `interest`, con borde de tinta de 2 px y círculo negro con check blanco. El estado sin seleccionar conserva círculo blanco visible. El marco independiente del teléfono usa `device`.

Los buscadores del Home tienen silueta de cápsula. Favoritos y guardado de ideas son controles circulares con iconos SVG. Las cards comerciales recortan la imagen dentro de sus esquinas; las fotos de producto se contienen sobre blanco. Las líneas finas y las áreas del plano original se conservan como excepción de fidelidad del mapa, no como pauta de decoración para otros componentes.

## Components

### Buttons

Controles claros, de ancho completo dentro del teléfono. El primario usa azul funcional y texto blanco; el secundario usa blanco y borde de app. Ambos tienen altura mínima de 44 px, espacio para icono y las medidas del frontmatter. Hover del primario en azul más oscuro; hover del secundario en gris azulado claro. Foco visible con contorno azul de 3 px; estado deshabilitado reduce opacidad. Los enlaces principales del relato usan tinta y texto blanco.

### Chips

Los selectores de caso de la exposición tienen borde gris y fondo blanco. El activo usa tinta y texto blanco. Son controles externos del prototipo; no se incorporan como una fila nueva en la interfaz del teléfono. Los segmentos Buscar/Escanear usan base gris, selección blanca y texto azul.

### Cards / Containers

Las cards de producto usan blanco, padding compacto, imagen contenida, título, precio y acciones. Los favoritos cambian su icono y fondo al guardarse. Las cards de campaña usan recursos fotográficos y textos HTML; conservan los productos y el orden de cada feed, incluido Black Friday. La card de ingreso a tienda replica 566:1183: fondo azul claro, radio 8, título a todo el ancho y texto/CTA a la izquierda de la ilustración.

### Inputs / Fields

Campos blancos, borde neutro y altura de 52 px en el formulario. Etiqueta arriba y ayuda debajo. El error local usa texto rojo y `role="alert"`; el foco conserva el contorno azul. Los campos de búsqueda tienen 44 px de alto. La demo valida el formulario localmente y no representa autenticación real.

### Navigation

La presentación mantiene cabecera, pie con anterior/siguiente y progreso, índice modal agrupado por capítulos y accesos a notas y demo. El índice anuncia apertura y cierre con aria-expanded; el enlace de salto lleva el foco al contenido sin cambiar de diapositiva. La navbar del teléfono replica 497:1177: Inicio, Categorías, Carrito, Listas y Cuenta, sobre blanco y al mismo nivel. Mide 402 × 90; cada destino ocupa 74 px dentro de gutters de 16. Carrito es azul con icono de 22 px; los otros iconos miden 24 px. Etiquetas Lato Regular 10/12 a 42 px del borde superior, separadas de los iconos, e indicador iOS a 8 px del borde inferior. Black Friday conserva esta barra blanca. Cámara 427:5864, registro y ficha mantienen su estructura sin añadir navbar.

### Intereses

Selección visual con `aria-pressed`, borde de tinta, círculo negro y check blanco. El estado sin seleccionar mantiene el círculo vacío blanco. Las seis imágenes y la distribución de dos columnas proceden del flujo final.

### Modo Tienda

La push conserva el paisaje, la fecha, la hora y una notificación blanca de 378 × 132 px, con radio 20 y posición 12 / 276. La hora usa SF Pro del sistema Apple, 72 / 80; la fecha y el título usan SemiBold. Ambas variantes se incluyen como fuentes locales.

El banner del Home usa azul suave #EDF4FC, textos y CTA independientes, y cierre que recupera espacio de contenido. Push y banner abren el mapa. El plano vigente es el recurso exportado del nodo 319:3992, con la ruta y «Pasillo 12 · estante B»; no se reconstruye su geometría. El recuadro de cámara usa la foto contextual SPAX vigente en Figma: imagen de 378 × 680 recortada dentro del viewport de 378 × 554, con máscara, guías, instrucciones y botón en HTML. El CTA Escanear abre la ficha de la misma SPAX 4 × 40 mm / 400 unidades. La foto de ficha es oficial; la escena de cámara es una recreación. Ubicación y servicios siguen siendo simulados.

### Alcance de navegación

Sólo se renderizan pantallas con un ID de la página 12:874. Se retiraron la bienvenida antigua de Modo Tienda y los paneles auxiliares creados para la demo. Los controles sin una pantalla de destino conservan el diseño y anuncian aria-disabled. Las confirmaciones de agregar y guardar usan los estados locales de la ficha de Figma, en un área blanca de 354 × 44 px a 24 / 672.

### Evidencia y decisiones de la exposición

Los hallazgos observados llevan su etiqueta bajo el título, junto a la captura que los respalda. Las propuestas y los supuestos se separan en otra franja para evitar atribuirles resultados de investigación. La tabla mantiene prioridades y esfuerzos; la fila Home añade «Propuesta desarrollada» para explicar qué se profundizó en el ejercicio. La elección del Home usa una superficie lima suave y muestra las dependencias; primer uso conserva su peso como alternativa P1.

Las pantallas se amplían desde controles accesibles. Los detalles de listas y productos usan ventanas con proporción y desplazamiento calculados sobre las capturas originales, sin transformar los archivos. La fórmula principal se divide visualmente en numerador y denominador y conserva una etiqueta accesible con la definición completa. El plan de validación separa las tres etapas de los criterios de implementación y ajuste.

## Redacción de la presentación

Usar títulos simples que nombren el contenido: «Ejercicio Sodimac», «Cómo hice el diagnóstico», «Principales hallazgos» o «Cómo mediría el impacto». La portada lleva la bajada «Diagnóstico y propuesta de diseño». Describir qué se hizo, qué se encontró y qué se propone con frases naturales, breves y concretas. Las notas acompañan la exposición en primera persona. Mantener las diferencias entre observaciones, reportes, inferencias y supuestos; las mejoras esperadas siguen pendientes de medición. Este criterio editorial fue solicitado por Isabel y no cambia los textos de la app tomados de Figma. El uso de IA se presenta junto a la evolución del diseño; después de las decisiones, medición y validación llevan directamente al prototipo. Las notas conectan estos cambios con el caso del clóset, sin atribuir resultados medidos a la propuesta.

## Do's and Don'ts

### Do:
- **Do** conservar los recursos originales, textos, orden del feed y cambios manuales de Isabel del Figma final leído.
- **Do** mantener el relato legible y las capturas ampliables para consultar sus detalles.
- **Do** preservar selección negra de intereses, push y banner hacia el mapa, y acciones fijas de la ficha.
- **Do** representar primer ingreso sin historial y diferenciarlo de los tres contextos de regreso ilustrativos.
- **Do** mantener visibles el foco de teclado y los nombres accesibles de los controles.

### Don't:
- **Don't** usar una captura completa como interfaz de la demo ni reemplazar los recursos individuales por redibujos genéricos.
- **Don't** trasladar la lima de la presentación a los controles del teléfono ni cambiar Lato o la paleta final.
- **Don't** ampliar las excepciones de texto pequeño o líneas del mapa a nuevas superficies.
- **Don't** atribuir autenticación, pagos, cámara, stock, datos históricos reales o impacto validado a la simulación.
- **Don't** atribuir impacto medido a Black Friday o Modo Tienda. Isabel incorporó Modo Tienda proactivo como P1 el 29/11/2026.

## Storytelling final · 29 de noviembre

Se conservan papel, tinta, lima y Lato. Portada sin índice ni fuentes, teléfonos rectos superpuestos y centrados dentro del área verde. Las metodologías usan dos bloques de texto: qué hice y qué obtuve, con enlace a Figma. La tabla muestra cinco iniciativas, mientras Figma conserva seis con el comparador al final. La arquitectura y la hipótesis incluyen Modo Tienda proactivo.

Cuatro ejemplos muestran la relación entre intereses seleccionados y Home. La animación dura 10 s y respeta movimiento reducido; Isabel pidió retirar el control de pausa. Las pantallas se alinean al borde izquierdo de cada bloque de texto. El PDF muestra el Home estático. En todas las cards de producto del prototipo, incluidas las del feed y Black Friday, las etiquetas alternan de arriba abajo: 5 s de oferta, transición de 0,3 s, 5 s de Envío Plus+ y transición de 0,3 s. Se conservan los porcentajes existentes; donde no había porcentaje se usa «Oferta». IntersectionObserver suspende el movimiento fuera de vista y visibilitychange cuando se oculta el documento. Con movimiento reducido se muestran las dos etiquetas sin rotación.

Los espacios de video conservan su tamaño y posición en el feed. Un MP4 local de interior (640 × 360, aproximadamente 11 s y 865 KB) se reproduce automáticamente, sin sonido, inline y en loop al entrar en vista. Por pedido de Isabel no hay controles nativos, botones superpuestos, etiqueta de formato, duración ni barra de progreso. Se conservan los textos Publicidad, título y Ver productos debajo del video. Se pausa fuera de vista y con la pestaña oculta. El video mantiene autoplay también con movimiento reducido; las animaciones de UI y tags sí respetan esa preferencia. El clip es contenido ilustrativo con crédito y licencia en `assets/videos/SOURCES.md`.

La hora de iOS usa la familia del sistema Apple / SF Pro Display como en el diseño vigente de H99–H100. Es una excepción acotada a la hora; Lato sigue en el resto. Se registró la excepción `design-system-font=sf pro display` en el detector. No se amplió la prueba de dark azul descartada por Isabel.

## Ajustes de interacción y alto · 29 de noviembre

Los títulos de criterios no tienen enlace ni hover. Los enlaces a Figma se muestran al final de cada bloque con el formato del enlace adicional de P1; sus dos referencias van lado a lado. Los criterios y el cuerpo de la slide 8 usan 15 px en escritorio, móvil y PDF. Por indicación de Isabel del 30 de noviembre, la bajada hereda el tamaño general de las otras slides. El teléfono siempre conserva su base 402 × 874: el prototipo mide el espacio real del área disponible y se escala para mostrarlo completo. La altura considera el viewport visual, padding y controles. En móvil los controles quedan arriba con altura acotada y scroll propio. La demo embebida usa el mismo ajuste y el iframe ocupa su contenedor completo.

El flujo de registro e intereses (slide 14) aplica la misma alineación de los escenarios: cada pantalla parte del borde izquierdo de su bloque de texto, también al imprimir.

## Navegación y escáner · 29 de noviembre

Se conserva la navbar 497:1177 con Carrito central. El encabezado reutiliza el icono de escáner de la referencia de Isabel 472:8578, componente 224:23585, en lugar del carro que seguía junto al buscador. Se sustituyeron solo las siete instancias de icono de los Homes finales; el resto de cada pantalla conserva su firma. Las instancias anidadas mantienen sus 22 px y el buscador sus 289 px. Los dos encabezados oscuros reutilizan el token claro de su icono de búsqueda para conservar contraste. En HTML, el SVG original se usa como máscara con color heredado, botón etiquetado y foco visible; abre 427:5864. Las seis referencias locales de Home y mapa se exportaron de nuevo, con versión en sus URLs para evitar capturas antiguas. PDF y ZIP actualizados.

## Card de ingreso a Modo Tienda · 29 de noviembre

En todos los Homes del prototipo se usa la card aprobada 521:11639, componente final 566:1183. Mide 386 × 164 px, con padding vertical de 24 y horizontal de 12. Título Lato SemiBold 16/20; fila con gap 16, texto de 234 px en Lato Regular 13/18 y CTA blanco de 186 × 44 en SemiBold 15/20. La imagen original de tienda tiene un viewport de 112 × 88; su crop se traduce desde la matriz Figma a tamaño y posición CSS, sin recortar ni modificar el PNG. Colores propios de la card: superficie #EDF4FC, tinta #17191C, descripción #62666D y borde #DFE2E6.

El CTA «Ingresa al Modo tienda» lleva al mapa existente 319:3919. Desde ahí se conserva Buscar/Escanear y la ficha. El regreso mantiene el Home y perfil de origen, incluido Black Friday. Se conservan las entradas previas de push y banner. La card comparte la misma función de render en los tres perfiles, Black Friday, Home Tienda y primer ingreso; reemplaza el módulo anterior completo de título y dos cards. Ver source/figma-store-invite-2026-11-29.json y source/prototype-store-invite-2026-11-29.json.

## Modo Tienda vigente · 30 de noviembre

El encabezado 552:2099 sustituye la marca lateral por Más y presenta «Modo Tienda» junto con «Sodimac Ñuñoa · Cambiar». Se aplica a búsqueda, cámara y ficha. Mantiene 54 px de status y 56 px de navegación, título Lato SemiBold 16/20, contexto y Más 12/16, controles de 44 px. El menú 583:11939 se muestra como panel de 402 × 408 a y 466, radio superior de 12 px y fondo al 32%. Ayuda, Servicios y Códigos de pago conservan iconos, textos, orden y geometría de Figma. El menú se abre sobre la vista de origen, cierra con botón, fondo o Escape, mantiene foco dentro del panel y lo devuelve al disparador. Los destinos no existentes en la página final siguen sin nueva pantalla. Las fotografías originales auditadas conservan sus bytes; se renovaron seis capturas de referencia y se reutilizan recursos locales.

## Portada de referencia · 30 de noviembre

Isabel pidió reproducir su captura de las 13:08 y después precisó que el fondo debe usar el mismo verde del resto de la presentación. La portada usa columnas de 53,44% y 46,56%, sin margen exterior ni separación entre texto y arte. El bloque verde ocupa el alto disponible entre encabezado y pie y usa var(--lime), #add500.

El texto conserva «Ejercicio Sodimac», «Diagnóstico y propuesta de diseño» y «App iOS Chile». En el viewport de referencia de 1017 × 556, el título mide 54 px, con tracking de −0,015 em; la bajada, 22,5 px. El bloque de texto parte de 4,82 vw y se desplaza 6 px arriba del centro. El encabezado muestra solo la marca en la portada; el resto de las slides conserva su firma anterior.

Se reutilizan las capturas 223-2 y 223-735, sin generar imágenes. Los teléfonos quedan rectos, superpuestos y recortados abajo: primero a 16% / 4,1% del bloque, segundo a 41% / 12,4%. Su ancho mínimo es 42% del área verde y crece con su alto para mantener el recorte en pantallas altas. Bajo 740 px, texto y arte se apilan. El PDF conserva la composición a todo el ancho en su página 16:9, sin los controles de exposición.

## Distribución de criterios · 30 de noviembre

Los cuatro criterios conservan dos columnas en escritorio. La grilla ocupa el alto restante tras título y bajada y reparte las filas con align-content: space-evenly, separación mínima de 32 px y margen superior de 24 px. El PDF usa la misma distribución; móvil conserva una columna de altura natural con scroll. La bajada comparte la escala general: 21 px en 847 × 803, 20 px en 1280 × 720, 19 px en móvil y 18 px en PDF. Los criterios siguen en 15 px.
