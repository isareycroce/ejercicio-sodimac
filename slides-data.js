window.SLIDES = [
  {
    "id": "inicio",
    "title": "Ejercicio Sodimac",
    "chapter": "Contexto",
    "layout": "cover",
    "lead": "Diagnóstico y propuesta de diseño",
    "body": "App iOS Chile",
    "items": [
      {
        "title": "Contenido",
        "text": "Diagnóstico, priorización, propuesta de Home y prototipo navegable."
      }
    ],
    "source": [],
    "notes": [
      "Presento el diagnóstico de la app iOS Chile y la propuesta de Home y Modo Tienda.",
      "El relato conecta los objetivos, el diagnóstico, la priorización, la propuesta y el prototipo."
    ],
    "minutes": 0.75
  },
  {
    "id": "estrategia",
    "title": "Objetivos del ejercicio",
    "chapter": "Contexto",
    "layout": "decision",
    "lead": "Mejorar la conversión, aumentar el ticket y facilitar la búsqueda del producto adecuado.",
    "body": "Estos objetivos me sirvieron para evaluar qué problemas abordar y qué cambios proponer.",
    "items": [
      {
        "title": "Conversión",
        "text": "Reducir las dificultades que impiden completar una compra."
      },
      {
        "title": "Ticket",
        "text": "Ofrecer complementos que ayuden a resolver la necesidad de compra."
      },
      {
        "title": "Encontrabilidad",
        "text": "Facilitar que las personas encuentren y elijan el producto que necesitan."
      }
    ],
    "source": [
      {
        "label": "Estrategia",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=0-1"
      },
      {
        "label": "Iniciativas de diseño",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=40-1044"
      }
    ],
    "notes": [
      "Tomé estos tres objetivos como punto de partida para el diagnóstico.",
      "En el caso del clóset, encontrar las cajas adecuadas aporta a la encontrabilidad; poder pagarlas, a la conversión.",
      "Los complementos podrían aportar al ticket si son útiles para esa compra. Habría que comprobarlo.",
      "Son objetivos del ejercicio, sin resultados medidos. Para identificar oportunidades revisé cuatro fuentes."
    ],
    "minutes": 1.25
  },
  {
    "id": "diagnostico",
    "title": "Cómo hice el diagnóstico",
    "chapter": "Diagnóstico",
    "layout": "method",
    "lead": "Combiné cuatro metodologías para entender la experiencia y detectar oportunidades de mejora. Partí de Sodimac iOS Chile y contrasté el recorrido con referencias de otras apps y comentarios de usuarios",
    "body": "",
    "items": [
      {
        "title": "Zero User",
        "text": "Relevamiento del primer uso, las ayudas y la navegación inicial.",
        "source": [
          {
            "label": "Zero User",
            "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=19-1860"
          }
        ]
      },
      {
        "title": "Journey",
        "text": "Recorrido de una compra concreta, desde buscar una solución hasta pagar.",
        "source": [
          {
            "label": "Journey",
            "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=19-1855"
          }
        ]
      },
      {
        "title": "Benchmark",
        "text": "Revisión de apps móviles para contrastar patrones y explorar soluciones.",
        "source": [
          {
            "label": "Benchmark iOS",
            "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=23-73"
          }
        ]
      },
      {
        "title": "Voz del usuario",
        "text": "Revisión de reseñas y reclamos para ampliar las señales del diagnóstico.",
        "source": [
          {
            "label": "Voz del usuario",
            "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=28-9"
          }
        ]
      }
    ],
    "source": [],
    "notes": [
      "Zero User, Journey y el primer escaneo de feedback fueron un relevamiento 100% manual.",
      "Esa base me permitió tomar contexto antes de incorporar la IA.",
      "Voy a presentar cada metodología, qué hice y qué obtuve."
    ],
    "minutes": 1.5
  },
  {
    "id": "zero-user",
    "title": "Zero User",
    "chapter": "Diagnóstico",
    "layout": "methodology",
    "lead": "",
    "body": "",
    "items": [
      {
        "title": "Qué hice",
        "text": "Recorrí manualmente la app desde el primer ingreso. Registré los pasos de entrada, permisos, configuraciones, ayudas y navegación."
      },
      {
        "title": "Qué obtuve",
        "text": "Identifiqué acumulación de pasos y onboardings, configuraciones redundantes y ayudas que aparecen mientras se navega. El relevamiento dio base a la iniciativa de simplificar el FTU."
      }
    ],
    "source": [
      {
        "label": "Ver Zero User en Figma",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=19-1860"
      }
    ],
    "notes": [
      "El relevamiento fue manual y me permitió conocer la app desde cero.",
      "Registré lo que aparecía en cada paso y las fricciones del primer uso.",
      "El resultado orienta una mejora higiénica del FTU."
    ],
    "minutes": 2
  },
  {
    "id": "recorrido",
    "title": "Journey de compra",
    "chapter": "Diagnóstico",
    "layout": "methodology",
    "lead": "",
    "body": "",
    "items": [
      {
        "title": "Qué hice",
        "text": "Documenté una compra para organizar mis zapatillas en el clóset. Recorrí búsqueda, comparación de medidas, entrega y pago."
      },
      {
        "title": "Qué obtuve",
        "text": "Detecté categorías duplicadas y bloques que compiten en el Home, recorridos confusos y dudas sobre las medidas y la entrega. El pago falló como invitada y pude comprar con sesión iniciada usando la misma tarjeta."
      }
    ],
    "source": [
      {
        "label": "Ver Journey en Figma",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=19-1855"
      }
    ],
    "notes": [
      "La tarea concreta fue encontrar cajas que cupieran en mi clóset.",
      "Documenté las fricciones por etapa y distinguí oportunidades de diseño de problemas que requieren otras áreas.",
      "El fallo de pago corresponde a mi recorrido y no permite atribuir una causa técnica."
    ],
    "minutes": 2.5
  },
  {
    "id": "benchmark",
    "title": "Benchmark de apps",
    "chapter": "Diagnóstico",
    "layout": "methodology",
    "lead": "",
    "body": "",
    "items": [
      {
        "title": "Qué hice",
        "text": "Contrasté flujos y patrones de apps móviles con base en Sodimac iOS Chile. Revisé referencias de Home, selección de intereses, comparación y complementos en el carro."
      },
      {
        "title": "Qué obtuve",
        "text": "Encontré selección visual de intereses en Pinterest, comparación desde resultados en Best Buy y recomendaciones con agregado desde el carro en IKEA y Crate & Barrel. Los patrones orientaron las alternativas de diseño."
      }
    ],
    "source": [
      {
        "label": "Ver benchmark en Figma",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=23-73"
      }
    ],
    "notes": [
      "El benchmark considera apps móviles.",
      "Las referencias aportan patrones para explorar soluciones en Sodimac.",
      "La presencia de una función en otra app no demuestra su impacto en este ejercicio."
    ],
    "minutes": 2
  },
  {
    "id": "voz-usuario",
    "title": "Voz del usuario",
    "chapter": "Diagnóstico",
    "layout": "methodology",
    "lead": "",
    "body": "",
    "items": [
      {
        "title": "Qué hice",
        "text": "Partí de un primer escaneo manual de feedback y amplié la revisión de reseñas y reclamos. La muestra reúne 264 reseñas de Google Play, 16 de App Store y 5 reclamos seleccionados, del 27 de octubre al 26 de noviembre de 2026."
      },
      {
        "title": "Qué obtuve",
        "text": "Agrupé los reportes en búsqueda, envío, compra, escáner y postventa. Aparecieron 11 reseñas sobre escáner, 6 reseñas Android sobre búsqueda y 2 reseñas iOS sobre envío. Son señales para investigar, sin atribuirles alcance general."
      }
    ],
    "source": [
      {
        "label": "Ver voz del usuario en Figma",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=28-9"
      }
    ],
    "notes": [
      "El primer escaneo fue manual. Después usé IA para ampliar y organizar evidencia.",
      "Los comentarios son relatos de usuarios. Android mezcla países que no pude verificar.",
      "El escáner existe y ahora desarrollo una oportunidad omnicanal con un acceso proactivo a Modo Tienda."
    ],
    "minutes": 2
  },
  {
    "id": "priorizacion",
    "title": "Criterios de priorización",
    "chapter": "Priorización",
    "layout": "priorities",
    "lead": "Primero evalué si el problema bloqueaba la tarea y si la persona podía recuperarse. Para ordenar dentro de cada P, consideré cercanía a la compra, evidencia, esfuerzo y dependencias.",
    "body": "",
    "items": [
      {
        "title": "P0 · Resolver bloqueos críticos",
        "linkLabel": "Ver iniciativas P0",
        "criterion": "Problemas que impiden completar la compra o usar una sección principal y requieren atención inmediata.",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=33-85"
      },
      {
        "title": "P1 · Destrabar y facilitar tareas",
        "linkLabel": "Ver iniciativas P1",
        "criterion": "Mejoras con impacto directo en los objetivos: quick wins de bajo esfuerzo o apuestas de mayor esfuerzo para probar con un MVP.",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=40-1044",
        "extraLink": {
          "label": "Ver fricciones P1",
          "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=33-133"
        }
      },
      {
        "title": "P2 · Sostener la mejora continua",
        "linkLabel": "Ver iniciativas P2",
        "criterion": "Optimizar tareas existentes, reducir carga cognitiva y homologar la experiencia y sus componentes.",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=33-319"
      },
      {
        "title": "Fuera del alcance de diseño",
        "linkLabel": "Ver fuera de alcance",
        "criterion": "Iniciativas que requieren acuerdos o validación con otras áreas antes de avanzar en diseño.",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=40-956"
      }
    ],
    "source": [],
    "notes": [
      "Asigno la P por bloqueo y posibilidad de recuperación.",
      "Dentro de cada P, el esfuerzo también modifica el orden junto al impacto, el respaldo y las dependencias.",
      "Los enlaces al final de cada bloque abren el grupo correspondiente en Figma."
    ],
    "minutes": 3
  },
  {
    "id": "cinco-apuestas",
    "title": "Cinco iniciativas de diseño",
    "chapter": "Priorización",
    "layout": "initiatives",
    "lead": "Prioricé Home y Modo Tienda para la propuesta, FTU como siguiente paso, y mejoras del carro y el pago.",
    "body": "",
    "items": [
      {
        "title": "Home",
        "text": "Ordenar ofertas, inspiración y productos. Personalizar el contenido y facilitar que la persona retome su actividad.",
        "tag": "P1 · Alto / alta dependencia"
      },
      {
        "title": "Modo Tienda proactivo",
        "text": "Potenciar conversión y encontrabilidad omnicanal con una experiencia proactiva al entrar a tienda.",
        "tag": "P1 · MVP por estimar / con dependencia"
      },
      {
        "title": "Primer uso y onboarding",
        "text": "Simplificar una experiencia higiénica, con baja dependencia. Siguiente paso para abordar.",
        "tag": "P1 · Medio / baja dependencia"
      },
      {
        "title": "Carro con complementos",
        "text": "Recomendar complementos, packs y favoritos relacionados, con opción de agregarlos al carro.",
        "tag": "P2 · Alto"
      },
      {
        "title": "Pago express y respaldo",
        "text": "Evaluar medios de pago y alternativas disponibles con Desarrollo y Pagos.",
        "tag": "P2 · Medio / con dependencia"
      }
    ],
    "source": [
      {
        "label": "Ver iniciativas en Figma",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=40-1044"
      }
    ],
    "notes": [
      "Modo Tienda es la segunda P1 que presento, junto a Home.",
      "FTU sigue siendo P1 y lo propongo como próximo paso por su foco higiénico y baja dependencia.",
      "El comparador queda sexto en el listado de Figma y fuera de estas cinco iniciativas.",
      "El esfuerzo del MVP de Modo Tienda requiere estimación con Desarrollo y Operaciones."
    ],
    "minutes": 3
  },
  {
    "id": "eleccion-home",
    "title": "Por qué elegí el Home",
    "chapter": "Priorización",
    "layout": "decision",
    "lead": "El Home permite mejorar cómo las personas encuentran productos y retoman una compra. Modo Tienda extiende esa oportunidad a la experiencia presencial.",
    "body": "",
    "items": [
      {
        "title": "Home",
        "text": "Reorganizar navegación, ofertas y contenido personalizado. Priorizar listas y productos vistos para retomar tareas."
      },
      {
        "title": "Esfuerzo y dependencias",
        "text": "Definir datos disponibles y reglas de personalización, junto a los espacios y acuerdos comerciales."
      },
      {
        "title": "MVP de Modo Tienda",
        "text": "Probar una entrada proactiva por push o banner al llegar a tienda, con búsqueda, ubicación y acceso al escáner para potenciar la conversión omnicanal."
      },
      {
        "title": "Siguiente paso · FTU",
        "text": "Abordar la mejora higiénica del primer uso por su baja dependencia. Registro e intereses acompañan el prototipo para mostrar cómo se llega al Home."
      }
    ],
    "source": [
      {
        "label": "Home",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=40-1049"
      },
      {
        "label": "Modo Tienda",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=449-798"
      },
      {
        "label": "FTU",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=40-1057"
      }
    ],
    "notes": [
      "Desarrollo Home y un MVP de Modo Tienda.",
      "La entrada proactiva busca conectar la app con la visita presencial.",
      "FTU es el siguiente paso por su carácter higiénico y baja dependencia."
    ],
    "minutes": 2
  },
  {
    "id": "hipotesis",
    "title": "Hipótesis de diseño",
    "chapter": "Propuesta de diseño",
    "layout": "decision",
    "lead": "Un Home ordenado y personalizado, junto a una entrada proactiva a Modo Tienda, podría facilitar la encontrabilidad y potenciar la conversión omnicanal.",
    "body": "La estructura se adapta a los intereses de cada persona y al contexto de su visita.",
    "items": [
      {
        "title": "Navegación",
        "text": "Mantener visibles la búsqueda, las categorías y las ofertas."
      },
      {
        "title": "Contenido por intención",
        "text": "Mostrar contenido relacionado con lo que la persona declara que busca."
      },
      {
        "title": "Listas y visitados",
        "text": "Permitir retomar actividad anterior cuando exista un historial real."
      },
      {
        "title": "Modo Tienda proactivo",
        "text": "Ayudar a encontrar y conocer el producto desde que la persona entra a la tienda."
      }
    ],
    "source": [
      {
        "label": "Iniciativa · Home",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=40-1049"
      },
      {
        "label": "Flujo final",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=12-874"
      },
      {
        "label": "Modo Tienda",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=449-798"
      }
    ],
    "notes": [
      "La hipótesis combina Home, personalización y contexto presencial.",
      "La experiencia proactiva de Modo Tienda busca facilitar la tarea y conectar ambos canales.",
      "El efecto en conversión se plantea como hipótesis para probar."
    ],
    "minutes": 1.5
  },
  {
    "id": "iteraciones",
    "title": "Evolución de la propuesta",
    "chapter": "Propuesta de diseño",
    "layout": "process",
    "lead": "Partí explorando intereses e inspiración. Después ajusté la estructura para dar más presencia a ofertas y productos.",
    "body": "En cada versión revisé la composición, el contenido y los componentes del Home.",
    "items": [
      {
        "title": "Primeras versiones",
        "text": "Exploré una selección de intereses, tres contextos de uso y un feed de inspiración.",
        "tag": "01"
      },
      {
        "title": "Contenido comercial",
        "text": "Incorporé más presencia de ofertas y campañas con botones visibles.",
        "tag": "02"
      },
      {
        "title": "Organización del Home",
        "text": "Compacté el encabezado, ubiqué categorías antes de listas y mostré más contenido en la primera vista.",
        "tag": "03"
      },
      {
        "title": "Ajustes visuales",
        "text": "Refiné fotografías, textos editables, productos sobre blanco, tipografía Lato y componentes.",
        "tag": "04"
      }
    ],
    "source": [
      {
        "label": "Ideación · histórico",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=12-873"
      },
      {
        "label": "Flujo final · refinamiento",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=12-874"
      }
    ],
    "notes": [
      "Las primeras versiones tenían más peso en inspiración. Después busqué un equilibrio con la función comercial de Sodimac.",
      "Ajusté las ofertas para que se reconocieran como campañas y revisé el orden de los bloques.",
      "También fui refinando imágenes, textos, espacios y componentes directamente en Figma.",
      "Estos cambios son decisiones de diseño. Todavía no prueban una mejora en usabilidad o conversión.",
      "Para explorar y construir estas versiones usé distintas herramientas de IA. Voy a mostrar en qué me apoyaron y qué revisé."
    ],
    "minutes": 2
  },
  {
    "id": "ia-verificacion",
    "title": "Uso de IA",
    "chapter": "Propuesta de diseño",
    "layout": "ai",
    "lead": "El relevamiento inicial fue manual. Después incorporé IA para ampliar el análisis, explorar propuestas y construir el prototipo.",
    "body": "",
    "items": [
      {
        "title": "Relevamiento inicial",
        "text": "Zero User, Journey y el primer escaneo de feedback de usuarios son trabajo 100% manual mío. Me permitieron tomar contexto y construir una base robusta antes de incorporar la IA."
      },
      {
        "title": "Codex y MCPs",
        "text": "Usé Codex para ampliar la investigación, organizar evidencia y construir el HTML. Conecté los MCPs de Figma y Mobbin para trabajar con el diseño y consultar referencias de apps."
      },
      {
        "title": "Figma AI e ImageGen",
        "text": "Los usé para explorar fotografías e ilustraciones durante el diseño."
      },
      {
        "title": "Refinamiento manual",
        "text": "Revisé las fuentes y ajusté las propuestas directamente en Figma antes de llevarlas a HTML."
      }
    ],
    "source": [
      {
        "label": "Diagnóstico · fuentes",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=19-1855"
      },
      {
        "label": "Flujo final · propuesta",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=12-874"
      }
    ],
    "notes": [
      "El punto de partida del diagnóstico fue completamente manual.",
      "La IA intervino después sobre una base de contexto que ya conocía.",
      "Figma y Mobbin se conectaron mediante MCPs.",
      "Revisé las fuentes y ajusté las propuestas directamente en Figma antes de llevarlas a HTML."
    ],
    "minutes": 2
  },
  {
    "id": "decision-jerarquia",
    "title": "Arquitectura del Home",
    "chapter": "Propuesta de diseño",
    "layout": "design",
    "lead": "El encabezado compacto permite mostrar más opciones en la primera vista, con navegación y búsqueda optimizadas.",
    "body": "",
    "items": [
      {
        "title": "Navegación y búsqueda optimizadas",
        "text": "Reunir buscador, dirección y accesos por categoría en un encabezado compacto."
      },
      {
        "title": "Sección de ofertas fija",
        "text": "Mantener un espacio reconocible para ofertas y campañas al comienzo del Home."
      },
      {
        "title": "Retomar tareas y productos vistos",
        "text": "Priorizar las listas y los productos visitados para continuar una compra."
      },
      {
        "title": "Infinite feed personalizado",
        "text": "Generar un feed continuo de ofertas, campañas, ideas y productos 100% personalizado."
      }
    ],
    "source": [],
    "notes": [
      "La arquitectura mantiene una estructura común.",
      "Arriba están la navegación y búsqueda optimizadas, seguidas de una sección fija para ofertas.",
      "Después priorizo retomar tareas y productos vistos.",
      "El feed continuo adapta ofertas, campañas, ideas y productos a cada persona. El prototipo representa esa experiencia con contenido local."
    ],
    "minutes": 2
  },
  {
    "id": "flujo-entrada",
    "title": "Flujo de registro e intereses",
    "chapter": "Propuesta de diseño",
    "layout": "flow",
    "lead": "La propuesta permite ingresar, indicar el motivo de la visita y elegir intereses antes de llegar al Home.",
    "body": "",
    "items": [
      {
        "title": "Ingreso",
        "text": "Crear una cuenta o elegir otra opción de entrada.",
        "tag": "01"
      },
      {
        "title": "Motivo de la visita",
        "text": "Indicar qué busca la persona en Sodimac.",
        "tag": "02"
      },
      {
        "title": "Intereses",
        "text": "Elegir temas dentro del contexto seleccionado.",
        "tag": "03"
      },
      {
        "title": "Home",
        "text": "Ver contenido acorde a la selección previa.",
        "tag": "04"
      }
    ],
    "source": [
      {
        "label": "ver flujo completo",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=12-874"
      }
    ],
    "notes": [
      "El flujo recoge el motivo de la visita y algunos intereses para mostrar una propuesta de contenido.",
      "La selección se puede omitir. En una prueba revisaría si se entiende su utilidad y si agrega abandono.",
      "Las opciones de cuenta del prototipo son una simulación; no autentican contra un servicio real.",
      "El primer ingreso parte sin listas ni productos visitados.",
      "Los escenarios siguientes muestran cómo se adapta esa estructura según los intereses."
    ],
    "minutes": 2
  },
  {
    "id": "decision-contexto",
    "title": "Cuatro escenarios de personalización",
    "chapter": "Propuesta de diseño",
    "layout": "homes",
    "lead": "Cuatro ejemplos muestran cómo una misma estructura se adapta a tres personas según sus datos de registro e intereses.",
    "body": "",
    "items": [
      {
        "title": "Camila",
        "text": "Diseño y decoración. Intereses: decoración, organización y cocina.",
        "interest": "223-57",
        "home": "223-120",
        "context": "Decoración, organización y cocina"
      },
      {
        "title": "Diego",
        "text": "Compras cotidianas. Intereses: organización, jardín y terraza y herramientas.",
        "interest": "223-78",
        "home": "223-735",
        "context": "Organización, jardín y terraza y herramientas"
      },
      {
        "title": "Matías",
        "text": "Construcción y oficio. Intereses: herramientas, cocina y construcción.",
        "interest": "223-99",
        "home": "223-1277",
        "context": "Herramientas, cocina y construcción"
      },
      {
        "title": "Black Friday",
        "text": "El Home de Diego admite más ofertas y personaliza campañas, categorías y productos.",
        "interest": "223-78",
        "home": "273-31225",
        "context": "Diego · Más ofertas según sus intereses"
      }
    ],
    "source": [
      {
        "label": "Intereses",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=223-57"
      },
      {
        "label": "Homes",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=389-5006"
      },
      {
        "label": "Black Friday",
        "url": "https://www.figma.com/design/0DVaMz2eCLOybguADPNPCm/Ejercicio-Sodimac?node-id=273-31225"
      }
    ],
    "notes": [
      "Camila, Diego y Matías son los perfiles de ejemplo del ejercicio.",
      "Las animaciones conectan los intereses seleccionados con el Home de cada perfil.",
      "El cuarto caso es Black Friday: la estructura admite más ofertas y conserva la posibilidad de personalizar el Home."
    ],
    "minutes": 3
  },
  {
    "id": "medicion",
    "title": "Cómo mediría el impacto",
    "chapter": "Medición",
    "layout": "metrics",
    "lead": "Partiría por un Rollout progresivo con una muestra del 20% de los usuarios. Revisaría si más personas llegan a un producto desde el Home y avanzan en su compra.",
    "body": "",
    "items": [
      {
        "title": "Principal · Home → ficha de producto",
        "text": "Sesiones que abren una ficha desde el Home / sesiones que visitan el Home."
      },
      {
        "title": "Agregar desde el Home",
        "text": "Sesiones con un agregado al carro desde el Home / sesiones que visitan el Home."
      },
      {
        "title": "Recomendaciones",
        "text": "Sesiones que abren un producto del módulo / sesiones expuestas al módulo."
      },
      {
        "title": "Modo Tienda y conversión omnicanal",
        "text": "Apertura y uso desde push o banner, éxito al localizar un producto y compras atribuidas a visitas expuestas al MVP."
      },
      {
        "title": "Métricas de control",
        "text": "Compra confirmada, ticket, errores y rendimiento. Comprobar que no empeoren mientras mejora la navegación inicial."
      }
    ],
    "source": [],
    "notes": [
      "Mediría el paso del Home a la ficha y el agregado al carro.",
      "En Modo Tienda revisaría la apertura proactiva, el éxito al encontrar el producto y la conversión omnicanal.",
      "Son métricas propuestas para evaluar el impacto, sin resultados medidos."
    ],
    "minutes": 2
  },
  {
    "id": "demo",
    "title": "Prototipo navegable",
    "chapter": "Prototipo",
    "layout": "demo",
    "lead": "Voy a recorrer el ingreso, los tres Homes, Black Friday y Modo Tienda.",
    "body": "",
    "items": [
      {
        "title": "Ingresar",
        "text": "Recorrer las opciones de cuenta, el motivo de la visita y los intereses."
      },
      {
        "title": "Explorar los Homes",
        "text": "Revisar categorías, ofertas y contenido de los tres contextos."
      },
      {
        "title": "Entrar a Modo Tienda",
        "text": "Abrir la push o el banner del Home para llegar directamente al mapa."
      },
      {
        "title": "Escanear un producto",
        "text": "Pasar al escáner y abrir la ficha del producto."
      }
    ],
    "source": [],
    "notes": [
      "Recorrer registro e intereses, los tres perfiles, Black Friday y Modo Tienda.",
      "La push y el banner llevan al mapa. El escáner junto al buscador permite abrir la cámara y llegar a la ficha.",
      "La cámara, el mapa y las acciones representan interacciones del prototipo local."
    ],
    "minutes": 5.5
  }
];
