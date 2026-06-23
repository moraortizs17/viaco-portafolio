import { AITool, GalleryItem } from './types';

export const introductionText = {
  title: "Viaco, tu copiloto para cada recorrido",
  p1: "Moverse en patineta eléctrica por Bogotá debería ser simple. Pero la realidad es que las herramientas que existen hoy no fueron pensadas para este tipo de usuario. Google Maps y Waze están diseñados para carros, el transporte público tiene sus propias apps, y los patinadores quedaron en el medio: navegando por calles con tráfico, sin saber qué zonas evitar, y sin un lugar donde conectarse con otros que viven lo mismo que ellos todos los días.",
  p2: "Viaco nace para cerrar ese vacío.",
  p3: "Es una aplicación móvil desarrollada para los usuarios de patinetas eléctricas en Bogotá, construida sobre tres pilares: viaje, seguridad y comunicación. En el pilar de viaje, Viaco guía al usuario por ciclorutas en lugar de calles convencionales, y lo hace a través de indicaciones por voz para que no tenga que mirar el celular mientras va en movimiento. En el de seguridad, la app identifica y señala las zonas rojas de la ciudad, esos sectores que son peligrosos o simplemente no son aptos para circular en patineta. Y en el de comunicación, Viaco propone algo que ninguna otra app de navegación tiene: una comunidad activa donde los usuarios comparten rutas, reportan situaciones en tiempo real como vías cerradas o manifestaciones, y cuentan sus experiencias en la ciudad.",
  p4: "Viaco no es solo una app de mapas. Es una plataforma pensada para que moverse en patineta por Bogotá sea más seguro, más inteligente y más conectado con quienes hacen ese mismo recorrido cada día."
};

export const toolsData: AITool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT-4o",
    badge: "Slogan & Identity",
    prompt: `Eres un experto en Mercadeo y necesitas crear un slogan para un negocio que será lanzado dentro de poco:
El proyecto se llama Viaco, es un proyecto que trata de 3 pilares principales, viaje, seguridad y comunicación. Ayudar a los usuarios de patinetas eléctricas a viajar de forma más sencilla con Viaco pues este mostrará principalmente ciclorutas en lugar de calles convencionales para que puedan viajar de forma más sencilla y con una guía por voz para que no se tenga que sacar el celular en la calle. Por otro lado indicar las zonas rojas a evitar pues son peligrosas o no son aptas para este tipo de vehículos. Por último, la idea es crear comunidad, será como una red social de movilidad en donde las personas podrán hablar y subir sus anécdotas en las calles así como información importante (manifestaciones, vias cerradas, baches, etc)
- Crea al menos 10 ideas de slogans`,
    response: `Para Viaco, el slogan debería transmitir tres ideas: movilidad inteligente, seguridad en el trayecto y comunidad. Aquí tienes varias propuestas con enfoques distintos:

Enfoque: Viaje + Seguridad
1. Viaco: Tu ruta segura, tu mejor viaje.
2. Muévete mejor, llega seguro.  (WlNNER)
3. Cada trayecto cuenta, cada ruta protege.
4. Viaja con confianza, rueda con Viaco.
5. La forma inteligente de moverte.

Enfoque: Comunidad + Movilidad
1. Conectamos rutas, conectamos personas.
2. La comunidad que guía tu camino.
3. Juntos hacemos mejores trayectos.
4. Más que una ruta, una comunidad.
5. Comparte el camino, mejora la ciudad.

Enfoque: Innovación + Patinetas eléctricas
1. Tu copiloto para cada recorrido.
2. La app que entiende cómo te mueves.
3. Navega ciclorutas, evita riesgos, conecta experiencias.
4. Diseñada para quienes ruedan diferente.
5. Tu ciudad, vista desde una mejor ruta.

Enfoque: Startup tecnológica (más moderno)
1. Rueda inteligente. Conduce informado.
2. Menos riesgos, más camino.
3. Muévete libre. Muévete Viaco.
4. La movilidad que te acompaña.
5. Donde la ruta se encuentra con la comunidad.

MIS FAVORITAS PARA POSICIONAMIENTO DE MARCA:
👑 ¡Muévete mejor, llega seguro!
👣 Conectamos rutas, conectamos personas.
🛡️ Menos riesgos, más camino.
🛴 Tu copiloto para cada recorrido.
⚡ Muévete libre. Muévete Viaco.

Si buscas algo con potencial para convertirse en una marca grande (tipo Waze, Uber o Strava), me inclinaría por:
🏆 "Viaco: Muévete mejor, llega seguro"
Es corto, fácil de recordar y comunica claramente los dos beneficios principales del producto.`,
    tags: ["Slogan", "Branding", "Elevator Pitch"]
  },
  {
    id: "gemini",
    name: "Gemini Ultra",
    badge: "Market Segments & PESTEL",
    prompt: `Tengo un proyecto que se llama Viaco, es un proyecto que trata de 3 pilares principales, viaje, seguridad y comunicación. Ayudar a los usuarios de patinetas eléctricas a viajar de forma más sencilla con Viaco pues este mostrará principalmente ciclorutas en lugar de calles convencionales para que puedan viajar de forma más sencilla y con una guía por voz para que no se tenga que sacar el celular en la calle. Por otro lado indicar las zonas rojas a evitar pues son peligrosas o no son aptas para este tipo de vehículos. Por último, la idea es crear comunidad, será como una red social de movilidad en donde las personas podrán hablar y subir sus anécdotas en las calles así como información importante (manifestaciones, vias cerradas, baches, etc)

Con base a esa información, necesito que hagas lo siguiente:
1. Crear 3 segmentos ideales para este mercado
2. Desarrollar un PESTEL de la idea basada en información real en línea
3. Sugerir los medios principales para llegarle a mis 3 segmentos de forma eficiente

Nota: Recuerda pensar como especialista en marketing e investigación y basarse en información real para este proyecto`,
    response: `Para desarrollar el potencial estratégico de Viaco, debemos posicionarla no solo como una herramienta de navegación, sino como un ecosistema de seguridad y comunidad indispensable para el usuario de micromovilidad en Colombia.

Propuesta técnica basada en las tendencias de movilidad 2026:

1. SEGMENTOS DE MERCADO IDEALES:
He definido tres segmentos basados en sus motivaciones de uso:

• El "Commuter" Pragmático:
  - Perfil: Estudiantes y jóvenes profesionales (20-30 años) que usan la patineta como medio principal para ir a la universidad o trabajo.
  - Necesidad: Eficiencia, rutas rápidas, ahorro de tiempo y evitar el tráfico denso.
  - Valor Viaco: Guía por voz (evitar sacar el celular en tráfico) y alertas de cierres viales en tiempo real.

• El "Explorador" Recreativo:
  - Perfil: Personas que usan la patineta para fines de semana, ocio o recorridos por zonas urbanas/ciclopaseos.
  - Necesidad: Seguridad, descubrir nuevas rutas y evitar zonas peligrosas.
  - Valor Viaco: Mapa de zonas "aptas" vs. "zonas rojas" y la capa social para compartir puntos de interés o paradas seguras.

• El "Entusiasta" de la Comunidad:
  - Perfil: Usuarios altamente activos que ven la micromovilidad como un estilo de vida y parte de su identidad.
  - Necesidad: Pertenencia, estatus y validación social.
  - Valor Viaco: El componente de red social; subir anécdotas, fotos de baches, eventos de la comunidad y ganar "reputación" en la app mediante reportes útiles.

--------------------------------------------------

2. ANÁLISIS PESTEL (Contexto Colombia 2026):

• POLÍTICO: Reciente regulación del Ministerio de Transporte (mayo 2026) sobre seguridad de VMP (Vehículos de Movilidad Personal). Viaco debe alinearse con el RUNT y normas de seguridad activa.
• ECONÓMICO: El aumento en la venta de patinetas eléctricas (+148% en años recientes) demuestra un mercado en expansión. La inflación incentiva buscar alternativas más económicas al transporte privado.
• SOCIAL: Alta preocupación por la seguridad ciudadana y vial. Existe una fuerte tendencia hacia la "movilidad sostenible" y el bienestar colectivo.
• TECNOLÓGICO: Auge de la digitalización y plataformas MaaS (Movilidad como Servicio). Integración de datos en tiempo real es ahora un estándar esperado.
• ECOLÓGICO: Presión normativa para reducir la huella de carbono y el ruido en las ciudades. Alineación directa con objetivos de desarrollo sostenible de Bogotá/Chía.
• LEGAL: Nuevos límites de velocidad (25 km/h en zonas recreativas) y obligatoriedad de elementos reflectivos/luces que la app puede recordar como "Checklist de seguridad" antes de iniciar viaje.

--------------------------------------------------

3. ESTRATEGIA DE MEDIOS Y CAPTACIÓN:
Enfoque hiperlocal y basado en comunidades:

• Marketing de Guerrilla y "Embajadores de Ruta":
  Táctica: Colocación de códigos QR en puntos estratégicos de ciclorutas de alta afluencia (ej. Ciclovía, zonas universitarias en Chía/Bogotá) con mensajes como: "¿Bache cerca? Avisa a la comunidad. Descarga Viaco".
• Estrategia "Influencer" de Nicho:
  Táctica: Colaborar con creadores de contenido de movilidad urbana y vloggers de estilo de vida local que muestren cómo la app les salva de perderse o les ayuda a esquivar una zona peligrosa.
• Alianzas con Universidades y Centros de Negocios:
  Táctica: Aprovechar el entorno de usuario (ej. Smart Fit, campus de universidades). Ofrecer beneficios por referir amigos ("Crea tu crew de ruta").
• SEO Local y ASO (App Store Optimization):
  Táctica: Posicionarse para búsquedas específicas como: "rutas patinetas Bogotá", "mapa zonas seguras Chía", "alternativa ciclorutas".

💡 Sugerencia de Experto: Dado que la seguridad y las "zonas rojas" son pilares fundamentales, te recomiendo implementar un sistema de moderación colaborativa (estilo Waze) para que la información sobre peligros sea verificada por múltiples usuarios.`,
    tags: ["PESTEL", "Segments", "Colombia 2026"]
  },
  {
    id: "claude",
    name: "Claude 3.5 Sonnet",
    badge: "Differential Strategy",
    prompt: `Tengo un proyecto que se llama Viaco, es un proyecto que trata de 3 pilares principales, viaje, seguridad y comunicación. Ayudar a los usuarios de patinetas eléctricas a viajar de forma más sencilla con Viaco pues este mostrará principalmente ciclorutas en lugar de calles convencionales para que puedan viajar de forma más sencilla y con una guía por voz para que no se tenga que sacar el celular en la calle. Por otro lado indicar las zonas rojas a evitar pues son peligrosas o no son aptas para este tipo de vehículos. Por último, la idea es crear comunidad, será como una red social de movilidad en donde las personas podrán hablar y subir sus anécdotas en las calles así como información importante (manifestaciones, vías cerradas, baches, etc)

Analizar cómo Viaco se diferencia de otras aplicaciones similares a ella como por ejemplo Waze, Maps, Moovit, etc

Restricciones:
- Detallado
- Tono: estratégico
- Aterrizado al contexto colombiano, más específicamente en Bogotá`,
    response: `Aquí está el análisis estratégico de Viaco frente al ecosistema competitivo actual:
Viaco vs. el mercado de navegación: un análisis de diferenciación estratégica.
La propuesta de Viaco no compite de frente con las grandes plataformas de navegación; compite desde un ángulo que ellas estructuralmente no pueden cubrir. Para entender por qué, hay que diseccionar qué hace cada actor, dónde termina su alcance, y dónde empieza el espacio de Viaco.

EL ARGUMENTO CENTRAL DE DIFERENCIACIÓN:
Waze, Google Maps y Moovit fueron construidas sobre un supuesto implícito: el usuario se mueve en auto o en transporte masivo. Toda su lógica de enrutamiento, sus capas de datos, sus alertas y su interfaz están optimizadas para ese modelo. Esto no es una falla de estas plataformas; es simplemente su definición de scope. Y ese scope deja fuera a un segmento que crece rápidamente en Bogotá: los usuarios de microvehículos eléctricos.

Viaco no intenta ser "un Waze para patinetas". Eso sería una descripción demasiado débil. Su diferenciación opera en tres capas simultáneas:

• Capa 1 — Infraestructura preferencial (pilar Viaje):
Las plataformas existentes reconocen las ciclorutas como una capa opcional o secundaria dentro de un mapa vehicular. Para Viaco, la cicloruta es el mapa principal. Esto tiene implicaciones de producto muy concretas: el algoritmo de enrutamiento favorece por defecto los 636 km de cicloinfraestructura que tiene Bogotá, priorizando continuidad de ruta, superficie y segregación del tráfico. La guía por voz resuelve además un problema real de seguridad vial: el patinador no debe mirar la pantalla mientras rueda. Ningún competidor actual ha resuelto esto para este segmento específico.

• Capa 2 — Inteligencia de seguridad contextual (pilar Seguridad):
Waze tiene reportes de tráfico y accidentes. Pero "zona peligrosa para un auto" y "zona peligrosa para una patineta eléctrica" son categorías completamente distintas. Un bache menor en una vía de Chapinero es irrelevante para un conductor; puede ser una caída para un patinador. Una calle en Bosa sin cicloruta puede ser transitable para un auto pero inviable y riesgosa para un microvehículo. Viaco construye una capa de riesgo específica para el modo de transporte, no genérica. Eso incluye zonas de alta siniestralidad para microvehículos, vías con pendientes pronunciadas no aptas, y sectores con historial de inseguridad reportados por la propia comunidad.

• Capa 3 — Red social de movilidad (pilar Comunicación):
Aquí está quizás la apuesta más diferenciadora. Strava tiene comunidad, pero es deportiva y no de movilidad urbana cotidiana. Waze tiene reportes, pero son puntuales y sin conversación. Viaco propone algo que no existe hoy en el mercado colombiano: un espacio donde los usuarios de microvehículos comparten anécdotas, informan sobre manifestaciones, baches, vías cerradas o puntos de recarga, y construyen conocimiento colectivo del territorio. Esto transforma la app de una herramienta de consumo a una plataforma de contribución, lo que genera retención orgánica y efectos de red.`,
    tags: ["Differentiation", "Value proposition", "Benchmark"]
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    badge: "Strategic Pricing & Freemium",
    prompt: `Viaco es una app móvil para usuarios de patinetas eléctricas en Bogotá, Colombia. Sus pilares son navegación especializada para ciclovías, alertas de seguridad en tiempo real y comunidad social entre usuarios. El público objetivo son jóvenes de 18-35 años, urbanos, con conciencia ambiental y familiarizados con tecnología. La app esta en proceso de ideación y aún no tiene una base de usuarios consolidada.

Modelo de monetización:
- Freemium con anuncios: acceso gratuito a funciones básicas con publicidad integrada.
- Suscripción Pro mensual: acceso completo sin anuncios y con features avanzados.
- Suscripción Pro anual: mismo acceso que el plan mensual pero con descuento por compromiso anual.

Tarea:
Diseña una estrategia de precios completa para Viaco que incluya:
1. Precio recomendado para el plan pro mensual y anual en COP, justificado por el poder adquisitivo del segmento en Colombia.
2. Qué funciones deben estar en el plan gratuito vs. Pro.
3. Cómo debe presentarse el descuento anual para que sea psicológicamente atractivo.
4. Qué tipo de anuncios son viables en el plan gratuito sin dañar la experiencia.
5. Dame métricas clave para saber si el modelo está funcionando.

Restricciones:
- Mercado colombiano, precios en COP
- Competencia: apps gratuitas como Waze y Moovit
- Tono estratégico y directo
- Incluir benchmarks de apps similares en Latinoamérica si es posible`,
    response: `Estrategia de Precios Completa para Viaco en Colombia:

1. PRECIO RECOMENDADO EN COP (JUSTIFICADO):
• Plan Pro Mensual: $12.900 COP/mes (Benchmark: Spotify $14.900, Netflix Básico $18.900)
• Plan Pro Anual: $99.900 COP/año (Equivalente a ~$8.300/mes, que representa un 35% de descuento mensual)

Justificación por poder adquisitivo (Bogotá 2026): En el segmento de 18-35 años en Bogotá, muchos son estudiantes o empleados en cargos junior con ingresos entre $1.5 y $3 millones de COP. El precio mensual de $12.900 COP representa apenas el 0.7% de un salario mínimo colombiano de 2026 ($1.746.882 COP), logrando una resistencia de pago bajísima.

2. ESQUEMA DE FUNCIONES: PLAN GRATUITO VS. PRO:
• Plan Gratuito (Freemium con anuncios):
  - Navegación básica por ciclovías (Mapa con ciclorutas de Bogotá).
  - Hasta 3 alertas de seguridad al día (Siniestros, cierres o zonas de riesgo).
  - Perfil básico de usuario sin almacenamiento histórico.
  - Comunidad limitada: Lectura de posts, sin posibilidad de publicar en el mapa.
  - Rutas estándar sin optimización avanzada por seguridad de pavimentos.

• Plan Pro (Suscripción sin anuncios + Features premium de seguridad):
  - Navegación limpia de anuncios 100% libre de interrupciones.
  - Alertas de seguridad ILIMITADAS en tiempo real + predicciones automáticas.
  - Rutas de seguridad optimizadas por inteligencia artificial (evita zonas rojas).
  - Historial de trayectos inteligente y análisis de telemetría de viaje.
  - Publicación libre en la red social con insignias premium y rango comunitario.
  - Mapas offline (Guardar rutas completas para navegar sin gastar datos móviles).

3. TÁCTICAS PSICOLÓGICAS DE PRESENTACIÓN (DESCUENTO ANUAL):
Presentar el plan anual con mensajería directa y potente:
💰 PLAN PRO ANUAL:
➔ De $154.800 COP/año → a solo $99.900 COP/año.
✓ ¡Ahorras $54.900 COP directos (35% de descuento)!
✓ Es el equivalente a solo $8.300 COP mensuales.
✓ ¡Te regalamos 5 meses completos de Pro GRATIS!
⭐ "La opción más inteligente para proteger cada uno de tus viajes."

4. MODELO DE ANUNCIOS VIABLES (SIN ARRUINAR LA CONDUCCIÓN):
Para resguardar la seguridad del usuario y evitar distracciones letales durante sus trayectos en patineta, los anuncios se estructuran así:
• Permitidos:
  - Banners estáticos de pie de pantalla de perfil (siempre que el vehículo esté parqueado).
  - Pines patrocinados en el mapa (p.ej. tiendas de scooters especializados o cafeterías ecológicas en ciclovías).
• Totalmente prohibidos:
  - Anuncios con reproducción automática de audio.
  - Pop-ups de pantalla completa durante el modo de navegación activo.

5. MÉTRICAS CLAVE PARA VALIDACIÓN DEL MODELO:
• Tasa de conversión de usuario Gratuito a Pro (Meta: 3% a 5%).
• ARPU (Ingreso promedio mensual por usuario: Meta $1.500 COP).
• Churn Rate (Tasa de cancelación mensual: Meta <8%).`,
    tags: ["Pricing Strategy", "COP Colombia", "Monetization"]
  },
  {
    id: "deepseek",
    name: "DeepSeek-V3",
    badge: "Bogotá Spatial Context & Marketing Flow",
    prompt: `Eres un experto en neuromarketing y comportamiento del consumidor, necesito que crees el recorrido del cliente para la siguiente idea de negocio.

Tengo un proyecto que se llama Viaco, es un proyecto que trata de 3 pilares principales, viaje, seguridad y comunicación. Ayudar a los usuarios de patinetas eléctricas a viajar de forma más sencilla con Viaco pues este mostrará principalmente ciclorutas en lugar de calles convencionales para que puedan viajar de forma más sencilla y con una guía por voz para que no se tenga que sacar el celular en la calle. Por otro lado indicar las zonas rojas a evitar pues son peligrosas o no son aptas para este tipo de vehículos. Por último, la idea es crear comunidad, será como una red social de movilidad en donde las personas podrán hablar y subir sus anécdotas en las calles así como información importante (manifestaciones, vías cerradas, baches, etc)

La idea es crear una pagina web para que las personas puedan descargar la app desde ahí y también agregar la app en la Play Store y App Store

Los medios de comunicación que pienso usar son los siguientes:
- Tiktok
- Instagram
- Facebook
- Vallas publicitarias

Observaciones:
Recuerda darme el recorrido desde que ven el anuncio hasta que descargan la app`,
    response: `RECORRIDO DEL CLIENTE (NEUROMARKETING & JOURNEY) DESDE ANUNCIO HASTA DESCARGA:

• FASE 1: Conciencia (Atención y Descubrimiento)
  - Medios: TikTok, Instagram Reels, Facebook.
  - Contenido/Estímulo: Videos cortos en primera persona estilo 'Cámara subjetiva/POV' con audio real de Bogotá: el tráfico ensordecedor y de repente, un frenazo en seco sobre asfalto con la clásica pregunta: "¿Y si pudieras evitar esa calle peligrosa antes de llegar?".
  - Neuromarketing: Aversión a la pérdida y detección de peligro (amígdala). Se activan instantáneamente el contraste visual de rutas congestionadas vs. ciclorutas libres en verde fluorescente con Viaco.
  - Mensaje unificado para todo el journey: "Viaco: no solo mapas, tu red de movilidad segura. Ciclorrutas, zonas rojas y comunidad. Todo por voz, sin mirar el celular." 

• FASE 2: Consideración (Interés y Evaluación)
  - Punto de Contacto: Landing page dedicada.
  - Estructura: 3 bloques visuales muy claros (1. Viaje: ciclorutas optimizadas; 2. Seguridad: alertas de baches y crimen en tiempo real; 3. Comunidad: red social).
  - Tácticas: Prueba social activa ("Únete a los más de 500 patinadores que reportaron baches en Bogotá esta semana").

• FASE 3: Conversión (Descarga e Instalación)
  - Táctica: Botones limpios de descarga directa. El formulario de onboarding es de fricción cero: acceso inmediato en 1 clic utilizando cuentas de Google o Apple.

• FASE 4: Onboarding y Activación (Empezar a Rodar)
  - Mensaje de Bienvenida por Voz: "Viaco te protege. Tu ruta de hoy está limpia de baches y tiene prioridad en ciclorutas." Gamificación inmediata por activar el guiado por voz.

==================================================

EL CONTEXTO BOGOTANO COMO VENTAJA ESTRUCTURAL (EXTRACTO DE ANÁLISIS ESTRATÉGICO):
Bogotá tiene particularidades de micromovilidad y seguridad urbana que ninguna aplicación global de navegación (como Google Maps o Apple Maps) contempla de forma nativa. La accidentalidad y riesgos para conductores de patinetas eléctricas ha sido tema de debate álgido en el Concejo de la ciudad desde el año 2022. 

El Instituto de Desarrollo Urbano (IDU) y la Secretaría Distrital de Movilidad de Bogotá disponen de datos públicos actualizados sobre la cicloinfraestructura de la ciudad que Viaco integra directamente en su motor para personalizar la lógica de navegación y adaptarla a realidades hiperlocales y dinámicas como la ciclovía dominical bogotana, rutas alternas seguras en Chapinero, Usaquén o La Candelaria, y zonas de alto robo reportadas.`,
    tags: ["Neuromarketing", "Bogotá Context", "Customer Journey"]
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: "imagen-cicloruta-aerea",
    title: "Viaco al Atardecer (Nano Banana / Gemini)",
    prompt: "Quiero una imagen de una persona joven montando una patineta eléctrica por una cicloruta de Bogotá al atardecer, hora dorada, luz naranja cálida en los edificios, árboles verdes a los lados, sin carros alrededor, el rider se ve relajado y libre. Foto cinematográfica y realista.",
    url: "/imagen-cicloruta-aerea.jpg"
  },
  {
    id: "imagen-manos-celular",
    title: "Navegador de Ciclorutas (Canva AI)",
    prompt: "Quiero una imagen de primer plano de unas manos sosteniendo un celular mientras alguien va en patineta. En la pantalla se ve un mapa con ciclorutas marcadas en verde y alertas en rojo. El fondo está desenfocado y se ve una calle colombiana. Luz natural, estilo foto lifestyle, se siente cotidiano como una foto de Instagram.",
    url: "/imagen-manos-celular.jpg"
  },
  {
    id: "imagen-feed-comunidad",
    title: "Interfaz de la Comunidad (Leonardo AI)",
    prompt: "Quiero una foto auténtica de la pantalla de un celular en donde se tiene que ver claramente la interfaz de la comunidad de Viaco: un feed tipo red social con posts de otros usuarios, fotos de rutas, tal vez un reporte de un bache o una vía cerrada, íconos de reacciones, y el nombre Viaco visible en la parte superior de la pantalla. Luz natural de día, tarde soleada. Estilo fotografía urbana documental, nada de estudio.",
    url: "/imagen-feed-comunidad.jpg"
  },
  {
    id: "imagen-rider-nocturno",
    title: "Rider Nocturno en Bogotá (OpenArt)",
    prompt: "Crear una imagen nocturna de una persona joven montando una patineta eléctrica por una cicloruta bien iluminada de Bogotá. La cicloruta está pintada en el piso con líneas blancas claras y está completamente separada del tráfico vehicular. La persona lleva audífonos inalámbricos puestos porque está recibiendo las indicaciones de voz de Viaco, con la vista al frente, postura tranquila y segura. Al fondo se ven las luces de la ciudad de Bogotá, edificios iluminados, un TransMilenio pasando lejos.",
    url: "/imagen-rider-nocturno.jpg"
  },
  {
    id: "imagen-manos-abiertas",
    title: "Vista Aérea Cicloruta (ChatGPT / DALL-E)",
    prompt: "Para la imagen quiero una vista desde arriba de una cicloruta real de Bogotá, con el asfalto desgastado como son de verdad, líneas blancas en el piso, uso del día a día. Por esa cicloruta van varias personas en patinetas en la misma dirección, no en fila perfecta sino como va la gente en la vida real. No son renders, son personas con ropa casual bogotana, mochilas y auriculares. A los lados se ven andenes con árboles y pasto. Luz de mañana bogotana, blanca y fría. Estilo cámara análoga, con grano.",
    url: "/imagen-manos-abiertas.jpg"
  }
];

export const reflectionText = {
  quote: "El uso de herramientas de IA Generativa en el diseño de Viaco no fue un atajo, sino un acelerador de empatía. A través de Prompt Engineering avanzado, pudimos simular escenarios complejos de movilidad y resolverlos antes de que el primer rider encendiera su scooter.",
  author: "Viaco Design Team",
  location: "Bogotá, Colombia (Junio, 2026)",
  personalReflection: `Este proyecto me permitió explorar diferentes tipos de IAs, así como aprender a usarlas con mayor facilidad. Y es que, en ocasiones, no somos concientes del poder que tienen estas herramientas y hasta que punto son capaces de llegar; algo totalmente impensable años atrás.

Con este proyecto, ahora puedo decir que conozco más herramientas para usarlas en mi futuro trabajo y no solo eso, ahora también soy capaz de crear buenos prompts que me ayuden a potencializar estas mismas cuando las necesite, ya sea para crear una simple imagen o una estrategia de ventas enfocada a un segmento específico para una gran compañía.

Estos instrumentos definitivamente nos están cambiando la vida y no me imagino lo que nos espera en unos años y de lo que seremos capaces de hacer con ellas.`,
  audioScript: `En las calles de Bogotá, miles de personas se suben a sus scooters eléctricos cada día. Pero navegar la ciudad en dos ruedas no es solo cuestión de velocidad: es cuestión de seguridad, comunidad y confianza.
Viaco nació para responder a esa necesidad. Una aplicación diseñada específicamente para usuarios de scooters eléctricos, que combina navegación inteligente, alertas de seguridad en tiempo real y una comunidad activa de riders urbanos.
Con inteligencia artificial generativa, exploramos cómo comunicar esta visión: desde los prompts que definen la propuesta de valor, hasta las imágenes que dan vida a la identidad de la app. Cada pieza fue pensada para mostrar un producto que no solo te lleva de un punto a otro, sino que transforma la forma en que te mueves por la ciudad.
Viaco. Movilidad inteligente, comunidad en movimiento.`,
  videoPrompt: `Create a 15-second vertical video (9:16) advertising Viaco, a mobile app for electric scooter riders in Bogotá, Colombia. 
STYLE & MOOD: Urban, modern, dynamic. Color palette: deep teal (#0D7377) and electric green (#57CC99) on dark backgrounds. Clean sans-serif typography. Feel: real Bogotá street life, not corporate. Documentary-lifestyle hybrid.

SCENE SEQUENCE:
• Scene 1 (0–4s): Aerial shot of a real Bogotá cicloruta at morning light. Cold white natural light, desaturated colors, film grain. Several people riding electric scooters casually. Text overlay fades in: "¿Te mueves en patineta por Bogotá?" in white bold sans-serif, centered bottom third.
• Scene 2 (4–8s): Close-up of hands holding a phone while riding a scooter. Screen shows a map with ciclorutas highlighted in green and red danger zones marked. Blurred Colombian street in background. Voiceover continues. Text overlay: "Ciclorutas optimizadas. Zonas seguras." Small Viaco logo appears top-right corner.
• Scene 3 (8–12s): Phone screen close-up showing Viaco's community feed: social posts from riders, route photos, a pothole report, reaction icons. Natural daylight, warm tones. Text overlay: "Una comunidad que te acompaña." Viaco logo visible inside the app UI.
• Scene 4 (12–15s): Young rider on a cicloruta at night, city lights behind, wireless earbuds in, looking forward confidently. Bogotá skyline glowing in background. Full-screen Viaco logo fades in center with tagline below: "Tu copiloto para cada recorrido." Final frame: App store download badge bottom center.

AUDIO: Male or neutral voice, calm but energetic, Colombian Spanish accent. Voiceover reads exactly: "¿Te mueves en patineta por Bogotá? Viaco es tu copiloto. Ciclorutas optimizadas, alertas de zonas peligrosas y una comunidad que te acompaña en cada recorrido. Descárgala. Muévete mejor."
Background music: lo-fi urban beat, subtle, does not compete with voiceover.`
};
