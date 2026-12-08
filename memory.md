# Memoria del proyecto

Información acumulada sobre el sitio de Celina Colombo. Se actualiza cada vez que Celina dice "recordá que..." o "guardá que...".

## Proyecto
- Sitio web profesional para Celina Colombo, marketer digital freelance (Tandil).
- Cinco páginas: Home, Sobre mí, Servicios, Casos y Contacto.

## Contenido
- Servicios: Diagnóstico y estrategia (entrevista, observación, análisis de público, estrategia escrita y calendario por etapa del embudo) · Creación de contenido audiovisual con mirada documental · Publicidad en Meta Ads (creación, optimización y reporte mensual de métricas clave).
- Decisión 05/12/2026: ya no se ofrece Community Management. No volver a incluirlo en ningún texto (tampoco "Social Media Manager").
- Sin testimonios (decisión 05/12/2026): se sacaron de la Home y de Casos.
- Casos reales: Matafuegos Tandil (Industria y Seguridad B2B, en curso), 47 Street Tandil (Retail y Moda Juvenil), Foto Ya Verano, Mar del Plata (Lanzamiento de Marca y Turismo, temporada nov. 2025 – ene. 2026). Cada caso: El desafío / Estrategia y ejecución / Impacto y entregables. La lista "Marcas con las que trabajé" va arriba de todo en Casos (ya no está en la Home); abajo, los casos desarrollados con recuadro de imagen chico (4:1) y el logo de cada marca centrado.
- Logotipo de texto: "CELINA COLOMBO" (en mayúsculas, serif), en el menú y el footer. Marca personal, no "Doble Hemisferio".
- Nombres de servicios: Diagnóstico y estrategia (anchor `servicios.html#t-estrategia`) · Creación de contenido audiovisual · Publicidad en Meta Ads. En el formulario: "Diagnóstico y estrategia" y "Contenido audiovisual".
- Diferencial: análisis sociológico + mirada documental/cinematográfica, enfocado en negocios construidos sobre la base de lo humano ("no vendo packs de contenido").
- Footer sin Instagram: solo WhatsApp (pestaña nueva) y mail.
- Bloque CTA lima solo al final de la Home.
- Contacto: Celina Colombo, tel/WhatsApp 249 452-3694 (+54 9 249 452-3694), celina.colombo15@gmail.com, Tandil.
- No inventar métricas ni testimonios: se marcan como [COMPLETAR].

## Diseño
- Rediseño (29/11/2026) inspirado en una referencia de comunidad de social media marketers: papel cuadriculado, menú en caja con borde, botones píldora con punto, etiquetas tipo sticker en mono, cinta que se desplaza, tarjetas con foto arriba y cuerpo de color.
- Paleta: papel #FAFAF4, verde amarillo #C9DB6A (y claro #E6EEB4), verde bosque #1F3A2E (color sobrio), salvia #DDE6D3, texto #1C211E.
- Tipografías: DM Serif Display (títulos), Poppins (texto y palabra resaltada del hero), Space Mono (etiquetas y menú).
- Sin emojis decorativos. Fotos con bordes redondeados (ya no formato cine).

## Estructura y navegación
- Menú y footer idénticos en todas las páginas (Inicio, Sobre mí, Servicios, Casos, Contacto), con la página actual marcada.

## Técnico
- HTML + CSS + JS sin frameworks: `css/styles.css`, `js/main.js`, `img/` para fotos.
- Formulario de contacto (nombre, servicio, mensaje) abre WhatsApp en pestaña nueva con el mensaje armado; el script está dentro de `contacto.html`.
- Vista previa local: servidor PowerShell `.claude/serve.ps1` (configuración `web-celina` en `.claude/launch.json`), en http://localhost:8080.

## Preferencias de trabajo
- Responder siempre en español.
- Cambiar solo lo que Celina indica; todo lo demás queda igual.

## Decisiones y pendientes
- Pendiente: cargar fotos propias en `img/` y reemplazar los marcadores [TU FOTO].
- Pendiente: guardar en `img/` las fotos de los casos: caso-matafuegos.jpg, caso-47street.jpg, caso-fotoya.jpg (horizontales, 1600×400 aprox.).
- Logos de casos cargados (05/12/2026): logo-matafuegos.png, logo-fotoya.png y logo-47street.png (este venía en blanco sobre transparente con una capa "COMODO STAMP" de más; se dejó solo "47 STREET" en oscuro).
- Foto del caso Foto Ya cargada: img/caso-fotoya.jpg (Celina en la playa con la silla "Buscamos modelos"). Cuando un caso tiene foto, el logo pasa a la esquina inferior izquierda.
- Pendiente: fotos de los casos Matafuegos y 47 Street (caso-matafuegos.jpg, caso-47street.jpg) y las 6 fotos [TU FOTO].
- Simplificación (08/12/2026): cada página cuenta una sola cosa y la historia de Celina vive solo en Sobre mí. Inicio tiene una franja corta "Sobre mí" (foto cuadrada chica + "Miro las redes como socióloga y las filmo como realizadora" + botón "Conocé más sobre mí"). Se sacó "Cómo trabajo" de Sobre mí (repetía los servicios) y "Nombre" del recuadro de Contacto. Evitar repetir contenido entre páginas.
- Textos acortados (08/12/2026): Servicios y Casos quedaron en versión corta (frases breves, cifras de impacto en negrita). La bajada de Servicios ("Diagnóstico, producción y pauta…") no se toca. Casos abre con una fila de 3 logos que llevan a cada caso.
- Sin repeticiones entre Inicio y Servicios (08/12/2026): en Inicio, la bajada de servicios y las tarjetas 2 y 3 son ganchos cortos propios (no repiten las listas de servicios.html); el sticker del hero dice "Enfoque sociológico". En "Con qué trabajo" la pauta es solo Meta Ads (se sacó Google Ads). El menú cambia a escritorio en 900px, igual en CSS y JS.
