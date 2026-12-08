# Web de Celina Colombo — contexto completo para seguir trabajando

Este archivo tiene todo lo necesario para entender mi sitio web: el contexto del proyecto, las decisiones tomadas y el código completo de las 5 páginas, el CSS y el JS.

**Qué te pido:** usalo como referencia para asesorarme sobre diseño, textos, estructura, fotos y publicación. Respondé en español. Si proponés cambios, decime en qué página y en qué bloque van, y respetá la estética actual (papel cuadriculado, serif editorial, verde bosque y resaltado lima).

---


## Memoria del proyecto (memory.md)

# Memoria del proyecto

Información acumulada sobre el sitio de Celina Colombo. Se actualiza cada vez que Celina dice "recordá que..." o "guardá que...".

## Proyecto
- Sitio web profesional para Celina Colombo, marketer digital freelance (Tandil).
- Cinco páginas: Home, Sobre mí, Servicios, Casos y Contacto.

## Contenido
- Nunca usar la palabra "pauta" (08/12/2026): decir "publicidad digital" o "publicidad en Meta Ads", según el contexto. Aplica a la web y a cualquier texto.
- Servicios: Diagnóstico y estrategia (entrevista, observación, análisis de público, estrategia escrita y calendario por etapa del embudo) · Creación de contenido audiovisual con mirada documental · Publicidad en Meta Ads (creación, optimización y reporte mensual de métricas clave).
- Decisión 05/12/2026: ya no se ofrece Community Management. No volver a incluirlo en ningún texto (tampoco "Social Media Manager").
- Sin testimonios (decisión 05/12/2026): se sacaron de la Home y de Casos.
- Casos reales: Matafuegos Tandil (Industria y Seguridad B2B, en curso), 47 Street Tandil (Retail y Moda Juvenil), Foto Ya Verano, Mar del Plata (Lanzamiento de Marca y Turismo, temporada nov. 2025 – ene. 2026). Cada caso: El desafío / Estrategia y ejecución / Impacto y entregables. La lista "Marcas con las que trabajé" va arriba de todo en Casos (ya no está en la Home); abajo, los casos desarrollados con recuadro chico (4:1) que muestra un fragmento de Reel en loop, sin audio (img/reel-matafuegos.mp4, img/reel-47street.mp4, img/reel-fotoya.mp4). Si el video todavía no está en img/, se oculta y queda el fondo cuadriculado con el logo centrado; con video, el logo va a la esquina inferior izquierda.
- Logotipo de texto: "CELINA COLOMBO" (en mayúsculas, serif), en el menú y el footer. Marca personal, no "Doble Hemisferio".
- Nombres de servicios: Diagnóstico y estrategia (anchor `servicios.html#t-estrategia`) · Creación de contenido audiovisual · Publicidad en Meta Ads. En el formulario: "Diagnóstico y estrategia" y "Contenido audiovisual".
- Diferencial: análisis sociológico + mirada documental/cinematográfica, enfocado en negocios construidos sobre la base de lo humano ("no vendo packs de contenido").
- Footer sin Instagram: solo WhatsApp (pestaña nueva) y mail.
- Bloque CTA lima solo al final de la Home.
- Contacto: Celina Colombo, tel/WhatsApp 249 452-3694 (+54 9 249 452-3694), celina.colombo15@gmail.com, Tandil.
- No inventar métricas ni testimonios: se marcan como [COMPLETAR].

## Diseño
- Rediseño (29/11/2026) inspirado en una referencia de comunidad de social media marketers: papel cuadriculado, menú en caja con borde, botones píldora con punto, etiquetas tipo sticker en mono, cinta que se desplaza, tarjetas de color (las de Servicios en la Home ya no llevan foto, 08/12/2026).
- Paleta: papel #FAFAF4, verde amarillo #C9DB6A (y claro #E6EEB4), verde bosque #1F3A2E (color sobrio), salvia #DDE6D3, texto #1C211E.
- Tipografías: DM Serif Display (títulos), Poppins (texto y palabra resaltada del hero), Space Mono (etiquetas y menú).
- Sin emojis decorativos. Fotos con bordes redondeados (ya no formato cine).

## Estructura y navegación
- Menú y footer idénticos en todas las páginas (Inicio, Sobre mí, Servicios, Casos, Contacto), con la página actual marcada.

## Técnico
- HTML + CSS + JS sin frameworks: `css/styles.css`, `js/main.js`, `img/` para fotos.
- Formulario de contacto (diagnóstico, 08/12/2026): nombre, marca o Instagram, rubro (opcional), qué necesita (casillas, se pueden marcar varios servicios), presupuesto mensual estimado (opcional: Prefiero charlarlo primero / Solo producción puntual / Inversión inicial / marca chica / Plan integral mensual) y mensaje. Queda preparado para sumar un cotizador más adelante. Abre WhatsApp en pestaña nueva con el mensaje armado; el script está dentro de `contacto.html`.
- Vista previa local: servidor PowerShell `.claude/serve.ps1` (configuración `web-celina` en `.claude/launch.json`), en http://localhost:8080.

## Preferencias de trabajo
- Responder siempre en español.
- Cambiar solo lo que Celina indica; todo lo demás queda igual.

## Decisiones y pendientes
- Logos de casos cargados (05/12/2026): logo-matafuegos.png, logo-fotoya.png y logo-47street.png (este venía en blanco sobre transparente con una capa "COMODO STAMP" de más; se dejó solo "47 STREET" en oscuro).
- img/caso-fotoya.jpg (Celina en la playa con su cámara) ahora se usa en la franja Sobre mí de la Home (encuadre 38% 35%), ya no en el caso Foto Ya.
- Reels de los casos (08/12/2026): se probaron fragmentos de los Reels originales, pero no son cinematográficos y contradicen lo que promete la web, así que se sacaron. Los casos muestran el logo centrado sobre el fondo cuadriculado. El código de video sigue en casos.html: si se guarda img/reel-*.mp4, aparece solo. Los recortes quedaron en la raíz (recorte-reel-*.mp4) y los originales también, sin subir a GitHub.
- Plan para material audiovisual: 1) filmar B-roll nuevo en Matafuegos (proyecto en curso) con cámara y luz natural; 2) pieza propia de portfolio con un negocio de Tandil con oficio (filmar gratis a cambio de mostrarlo); 3) pedir permiso a la agencia para mostrar fragmentos de los Reels con cámara hechos para sus clientes. Cuando haya material nuevo, puede reemplazar al video de Servicios o sumarse a los casos.
- ffmpeg está instalado en esta compu (winget, Gyan.FFmpeg) para preparar videos.
- Video en Servicios (08/12/2026): el recuadro de "Creación de contenido audiovisual" muestra img/video-contenido.mp4, un loop de 16 s sin audio con 9 cortes de 1,8 s que alternan larroude.mp4 (cartel, llaves, autos, pared Renault, taller) con tomas solo de escenario de indica-site.mp4 (show en la Fiesta del Queso; sin el backstage de los músicos). Recortado a 4:3 (960×720), 2 MB. Los originales quedan en la raíz, sin subir.
- Pendiente: el retrato vertical [TU FOTO] de Sobre mí.
- Simplificación (08/12/2026): cada página cuenta una sola cosa y la historia de Celina vive solo en Sobre mí. Inicio tiene una franja corta "Sobre mí" (foto cuadrada chica + "Miro las redes como socióloga y las filmo como realizadora" + botón "Conocé más sobre mí"). Se sacó "Cómo trabajo" de Sobre mí (repetía los servicios) y "Nombre" del recuadro de Contacto. Evitar repetir contenido entre páginas.
- Textos acortados (08/12/2026): Servicios y Casos quedaron en versión corta (frases breves, cifras de impacto en negrita). La bajada de Servicios ("Diagnóstico, producción y publicidad digital…") no se toca. Casos abre con una fila de 3 logos que llevan a cada caso.
- Sin repeticiones entre Inicio y Servicios (08/12/2026): en Inicio, la bajada de servicios y las tarjetas 2 y 3 son ganchos cortos propios (no repiten las listas de servicios.html); el sticker del hero dice "Enfoque sociológico". En "Con qué trabajo" la pauta es solo Meta Ads (se sacó Google Ads). El menú cambia a escritorio en 900px, igual en CSS y JS.


## index.html

```html
<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Celina Colombo | Marketing digital en Tandil</title>
  <meta name="description" content="Celina Colombo, estratega de contenido en Tandil. Diagnóstico y estrategia, contenido audiovisual con mirada documental y campañas en Meta Ads.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Poppins:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <div class="aviso"><p>Estoy sumando marcas nuevas para 2027. <a href="contacto.html">Escribime y charlamos</a></p></div>

  <header class="encabezado">
    <div class="contenedor encabezado__fila">
      <a class="marca" href="index.html">Celina Colombo</a>
      <nav aria-label="Principal">
        <button class="menu__boton" type="button" aria-expanded="false" aria-controls="menu-lista">
          <span class="menu__icono" aria-hidden="true"></span>
          Menú
        </button>
        <ul class="menu__lista" id="menu-lista">
          <li><a class="menu__enlace" href="index.html" aria-current="page">Inicio</a></li>
          <li><a class="menu__enlace" href="sobre-mi.html">Sobre mí</a></li>
          <li><a class="menu__enlace" href="servicios.html">Servicios</a></li>
          <li><a class="menu__enlace" href="casos.html">Casos</a></li>
          <li><a class="menu__enlace menu__enlace--cta" href="contacto.html">Contacto</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="contenido">
    <!-- Hero -->
    <section class="hero cuadriculado">
      <div class="contenedor">
        <span class="etiqueta hero__sticker hero__sticker--1" aria-hidden="true">Enfoque<br>sociológico</span>
        <span class="etiqueta etiqueta--lima hero__sticker hero__sticker--2" aria-hidden="true">Desde Tandil</span>
        <p class="sobretitulo">Estrategia · Audiovisual · Meta Ads</p>
        <h1>
          <span class="hero__sans">contenido</span>
          <span class="hero__serif">con criterio y publicidad digital con números</span>
        </h1>
        <p class="bajada">Soy Celina. No vendo packs de contenido: diseño sistemas de comunicación a medida uniendo el análisis sociológico con la estética cinematográfica, para que tu marca deje de postear por postear y empiece a posicionarse.</p>
        <div class="acciones">
          <a class="boton" href="contacto.html">Escribime</a>
        </div>
      </div>
    </section>

    <!-- Cinta -->
    <div class="cinta">
      <p class="visually-hidden">Diagnóstico, contenido audiovisual, Meta Ads y mirada documental.</p>
      <div class="cinta__pista" aria-hidden="true">
        <span>Diagnóstico</span><span>|</span><span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Mirada documental</span><span>|</span>
        <span>Diagnóstico</span><span>|</span><span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Mirada documental</span><span>|</span>
        <span>Diagnóstico</span><span>|</span><span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Mirada documental</span><span>|</span>
        <span>Diagnóstico</span><span>|</span><span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Mirada documental</span><span>|</span>
      </div>
    </div>

    <!-- Servicios -->
    <section class="seccion" aria-labelledby="t-servicios">
      <div class="contenedor">
        <div class="cabecera-seccion cabecera-seccion--centro">
          <p class="sobretitulo">Qué hago por tu marca</p>
          <h2 id="t-servicios">Para marcas que quieren dejar de postear por postear y empezar a posicionarse.</h2>
          <p class="bajada">Un sistema pensado para negocios con identidad propia: ordenamos qué decir, lo filmamos sin poses forzadas y lo llevamos a quien te está buscando.</p>
        </div>
        <div class="grilla grilla--3">
          <article class="tarjeta tarjeta--lima">
            <div class="tarjeta__cuerpo">
              <h3>Diagnóstico y estrategia</h3>
              <p>Antes de filmar o armar las campañas de Meta Ads, entiendo tu negocio desde adentro: entrevista, observación y análisis de tu público. De ahí sale qué contar, cómo y a quién.</p>
              <a class="boton" href="servicios.html#t-estrategia">Ver más</a>
            </div>
          </article>
          <article class="tarjeta tarjeta--salvia">
            <div class="tarjeta__cuerpo">
              <h3>Creación de contenido audiovisual</h3>
              <p>Mostrá el detrás de escena real de tu marca con piezas filmadas a medida para generar cercanía y diferenciarte en segundos.</p>
              <a class="boton" href="servicios.html#t-contenido">Ver más</a>
            </div>
          </article>
          <article class="tarjeta tarjeta--bosque">
            <div class="tarjeta__cuerpo">
              <h3>Publicidad en Meta Ads</h3>
              <p>Hacemos que tu contenido llegue a personas con intención real de compra en Tandil y la zona, midiendo cada peso invertido.</p>
              <a class="boton" href="servicios.html#t-ads">Ver más</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Sobre mí -->
    <section class="seccion seccion--borde seccion--superficie" aria-labelledby="t-sobre">
      <div class="contenedor franja-sobre">
        <figure class="fotograma">
          <div class="fotograma__cuadro">
            <img src="img/caso-fotoya.jpg" alt="Celina Colombo trabajando con su cámara en la playa" width="1304" height="869" style="object-position: 38% 35%;">
          </div>
        </figure>
        <div>
          <p class="sobretitulo">Sobre mí</p>
          <h2 id="t-sobre">Miro las redes como socióloga y las filmo como realizadora</h2>
          <div class="acciones">
            <a class="boton" href="sobre-mi.html">Conocé más sobre mí</a>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA final -->
    <section class="cta-final" aria-labelledby="t-cta">
      <div class="contenedor">
        <h2 id="t-cta">¿Tenés ganas de mostrar lo que hacés y que tu negocio crezca?</h2>
        <p>Contame sobre tu marca y lo que estás buscando. Te respondo con una propuesta concreta, sin compromiso.</p>
        <div class="acciones">
          <a class="boton boton--primario" href="contacto.html">Escribime</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="pie">
    <div class="contenedor">
      <div class="pie__grilla">
        <div>
          <a class="marca" href="index.html">Celina Colombo</a>
          <p>Estrategia digital, contenido audiovisual y Meta Ads para marcas de Tandil y la región.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2>Páginas</h2>
          <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="sobre-mi.html">Sobre mí</a></li>
            <li><a href="servicios.html">Servicios</a></li>
            <li><a href="casos.html">Casos</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </nav>
        <div>
          <h2>Contacto</h2>
          <ul>
            <li><a href="https://wa.me/5492494523694" target="_blank" rel="noopener">WhatsApp 249 452-3694</a></li>
            <li><a href="mailto:celina.colombo15@gmail.com">celina.colombo15@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="pie__legal">
        <p>© <span id="anio">2026</span> Celina Colombo, Tandil, Buenos Aires</p>
      </div>
    </div>
  </footer>

  <script src="js/main.js" defer></script>
</body>
</html>

```


## sobre-mi.html

```html
<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sobre mí | Celina Colombo</title>
  <meta name="description" content="Quién es Celina Colombo: estratega de contenido, realizadora audiovisual y especialista en Meta Ads con formación en Sociología, en Tandil.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Poppins:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <div class="aviso"><p>Estoy sumando marcas nuevas para 2027. <a href="contacto.html">Escribime y charlamos</a></p></div>

  <header class="encabezado">
    <div class="contenedor encabezado__fila">
      <a class="marca" href="index.html">Celina Colombo</a>
      <nav aria-label="Principal">
        <button class="menu__boton" type="button" aria-expanded="false" aria-controls="menu-lista">
          <span class="menu__icono" aria-hidden="true"></span>
          Menú
        </button>
        <ul class="menu__lista" id="menu-lista">
          <li><a class="menu__enlace" href="index.html">Inicio</a></li>
          <li><a class="menu__enlace" href="sobre-mi.html" aria-current="page">Sobre mí</a></li>
          <li><a class="menu__enlace" href="servicios.html">Servicios</a></li>
          <li><a class="menu__enlace" href="casos.html">Casos</a></li>
          <li><a class="menu__enlace menu__enlace--cta" href="contacto.html">Contacto</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="contenido" class="cuadriculado">
    <section class="cabecera-pagina">
      <div class="contenedor">
        <h1>Hago marketing para marcas que tienen una historia que contar</h1>
        <p class="bajada">Y primero los ayudo a ordenar esa historia</p>
      </div>
    </section>

    <section class="seccion seccion--borde" aria-labelledby="t-historia">
      <div class="contenedor dos-columnas">
        <figure class="fotograma">
          <div class="fotograma__cuadro" style="aspect-ratio: 4 / 5;">
            <!-- Reemplazar por: <img src="img/celina.jpg" alt="Celina Colombo con su cámara" width="800" height="1000"> -->
            <span class="fotograma__marcador">[TU FOTO] Retrato tuyo, vertical, con luz natural</span>
          </div>
        </figure>
        <div>
          <h2 id="t-historia">De la sociología a la cámara</h2>
          <p>Me formé en Sociología en la Universidad Nacional de Mar del Plata. Cinco años aprendiendo a observar cómo se comporta la gente, qué consume y por qué. Hoy aplico esa mirada para entender a quién le habla cada marca antes de decidir qué publicar.</p>
          <p>Complementé esa base con la carrera de Marketing Digital y Publicidad en CoderHouse y experiencia en producción fotográfica y gráfica, donde aprendí a cuidar la estética hasta el último detalle.</p>
          <div class="frase-tachada">
            <p>Hoy me enfoco en crear estrategias únicas, porque creo que cada negocio lo es.</p>
            <s class="frase-tachada__nota">fórmulas definitivas</s>
          </div>
        </div>
      </div>
    </section>

    <section class="seccion seccion--borde seccion--superficie" aria-labelledby="t-herramientas">
      <div class="contenedor dos-columnas">
        <h2 id="t-herramientas">Con qué trabajo</h2>
        <ul class="datos">
          <li><strong>Publicidad digital</strong><span>Meta Ads (Facebook e Instagram)</span></li>
          <li><strong>Grabación</strong><span>Sony ZV-E10, iPhone 15, estabilizador y micrófonos inalámbricos</span></li>
          <li><strong>Edición</strong><span>Premiere Pro, CapCut, Lightroom, Photoshop y Canva</span></li>
          <li><strong>Organización</strong><span>Notion, Google Drive y planillas de seguimiento compartidas con vos</span></li>
          <li><strong>Rubros</strong><span>Indumentaria, marca personal, cuidado personal, gastronomía.</span></li>
        </ul>
      </div>
    </section>

  </main>

  <footer class="pie">
    <div class="contenedor">
      <div class="pie__grilla">
        <div>
          <a class="marca" href="index.html">Celina Colombo</a>
          <p>Estrategia digital, contenido audiovisual y Meta Ads para marcas de Tandil y la región.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2>Páginas</h2>
          <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="sobre-mi.html">Sobre mí</a></li>
            <li><a href="servicios.html">Servicios</a></li>
            <li><a href="casos.html">Casos</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </nav>
        <div>
          <h2>Contacto</h2>
          <ul>
            <li><a href="https://wa.me/5492494523694" target="_blank" rel="noopener">WhatsApp 249 452-3694</a></li>
            <li><a href="mailto:celina.colombo15@gmail.com">celina.colombo15@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="pie__legal">
        <p>© <span id="anio">2026</span> Celina Colombo, Tandil, Buenos Aires</p>
      </div>
    </div>
  </footer>

  <script src="js/main.js" defer></script>
</body>
</html>

```


## servicios.html

```html
<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Servicios | Celina Colombo</title>
  <meta name="description" content="Diagnóstico y estrategia, contenido audiovisual con mirada documental y campañas en Meta Ads con reporte mensual.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Poppins:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <div class="aviso"><p>Estoy sumando marcas nuevas para 2027. <a href="contacto.html">Escribime y charlamos</a></p></div>

  <header class="encabezado">
    <div class="contenedor encabezado__fila">
      <a class="marca" href="index.html">Celina Colombo</a>
      <nav aria-label="Principal">
        <button class="menu__boton" type="button" aria-expanded="false" aria-controls="menu-lista">
          <span class="menu__icono" aria-hidden="true"></span>
          Menú
        </button>
        <ul class="menu__lista" id="menu-lista">
          <li><a class="menu__enlace" href="index.html">Inicio</a></li>
          <li><a class="menu__enlace" href="sobre-mi.html">Sobre mí</a></li>
          <li><a class="menu__enlace" href="servicios.html" aria-current="page">Servicios</a></li>
          <li><a class="menu__enlace" href="casos.html">Casos</a></li>
          <li><a class="menu__enlace menu__enlace--cta" href="contacto.html">Contacto</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="contenido" class="cuadriculado">
    <section class="cabecera-pagina">
      <div class="contenedor">
        <h1>Servicios</h1>
        <p class="bajada">Diagnóstico, producción y publicidad digital. Podés contratar un servicio puntual o combinarlos en un sistema completo donde el contenido alimenta los anuncios y los datos guían cada decisión.</p>
      </div>
    </section>

    <section class="seccion seccion--borde">
      <div class="contenedor">

        <article class="servicio" aria-labelledby="t-estrategia">
          <div>
            <h2 id="t-estrategia">Diagnóstico y estrategia</h2>
            <p>Para saber qué contar antes de salir a publicar.</p>
          </div>
          <div>
            <p>Entrevista en profundidad, tiempo en tu espacio y análisis de tus redes, tu competencia y tu público. De ahí sale una estrategia escrita: qué contar, con qué tono y en qué orden:</p>
            <ol class="embudo">
              <li>
                <div>
                  <h3>Atracción</h3>
                  <p>Que te conozca gente nueva.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Consideración</h3>
                  <p>Que confíen en vos: cómo trabajás y quién es tu equipo.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Conversión</h3>
                  <p>Que te escriban o te compren.</p>
                </div>
              </li>
            </ol>
          </div>
        </article>

        <article class="servicio" aria-labelledby="t-contenido">
          <div>
            <h2 id="t-contenido">Creación de contenido audiovisual</h2>
            <p>Para que logres transmitir lo que querés.</p>
          </div>
          <div>
            <figure class="fotograma">
              <div class="fotograma__cuadro">
                <video src="img/video-contenido.mp4" autoplay muted loop playsinline preload="metadata" aria-label="Fragmentos de videos producidos por Celina: Larroude Automotores y un show en vivo en la Fiesta del Queso"></video>
              </div>
            </figure>
            <ul class="servicio__lista">
              <li><strong>Mirada documental:</strong> filmo el oficio, el equipo y el espacio para contar una historia, no solo un producto.</li>
              <li><strong>Reels, Stories y posteos</strong> pensados desde los primeros 3 segundos y con una línea visual coherente con tu marca.</li>
              <li><strong>Grabo y edito yo</strong>, y no hace falta que salgas en cámara: la historia también la cuentan tu producto y tu espacio.</li>
            </ul>
          </div>
        </article>

        <article class="servicio" aria-labelledby="t-ads">
          <div>
            <h2 id="t-ads">Publicidad en Meta Ads</h2>
            <p>Para transformar alcance en consultas calificadas, no solo en likes.</p>
          </div>
          <div>
            <ul class="servicio__lista">
              <li><strong>Campañas</strong> en Facebook e Instagram con el objetivo justo: mensajes, visitas, ventas o reconocimiento.</li>
              <li><strong>Optimización continua</strong> de públicos, anuncios y presupuesto.</li>
              <li><strong>Reporte mensual</strong> explicado de forma que lo entiendas: cuánto invertiste, a cuántos llegaste, cuántas consultas generaste y cuánto costó cada una.</li>
            </ul>
          </div>
        </article>

      </div>
    </section>

  </main>

  <footer class="pie">
    <div class="contenedor">
      <div class="pie__grilla">
        <div>
          <a class="marca" href="index.html">Celina Colombo</a>
          <p>Estrategia digital, contenido audiovisual y Meta Ads para marcas de Tandil y la región.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2>Páginas</h2>
          <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="sobre-mi.html">Sobre mí</a></li>
            <li><a href="servicios.html">Servicios</a></li>
            <li><a href="casos.html">Casos</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </nav>
        <div>
          <h2>Contacto</h2>
          <ul>
            <li><a href="https://wa.me/5492494523694" target="_blank" rel="noopener">WhatsApp 249 452-3694</a></li>
            <li><a href="mailto:celina.colombo15@gmail.com">celina.colombo15@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="pie__legal">
        <p>© <span id="anio">2026</span> Celina Colombo, Tandil, Buenos Aires</p>
      </div>
    </div>
  </footer>

  <script src="js/main.js" defer></script>
</body>
</html>

```


## casos.html

```html
<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Casos | Celina Colombo</title>
  <meta name="description" content="Casos reales de Celina Colombo: Matafuegos Tandil, 47 Street Tandil y Foto Ya Verano. Desafío, estrategia y resultados.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Poppins:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <div class="aviso"><p>Estoy sumando marcas nuevas para 2027. <a href="contacto.html">Escribime y charlamos</a></p></div>

  <header class="encabezado">
    <div class="contenedor encabezado__fila">
      <a class="marca" href="index.html">Celina Colombo</a>
      <nav aria-label="Principal">
        <button class="menu__boton" type="button" aria-expanded="false" aria-controls="menu-lista">
          <span class="menu__icono" aria-hidden="true"></span>
          Menú
        </button>
        <ul class="menu__lista" id="menu-lista">
          <li><a class="menu__enlace" href="index.html">Inicio</a></li>
          <li><a class="menu__enlace" href="sobre-mi.html">Sobre mí</a></li>
          <li><a class="menu__enlace" href="servicios.html">Servicios</a></li>
          <li><a class="menu__enlace" href="casos.html" aria-current="page">Casos</a></li>
          <li><a class="menu__enlace menu__enlace--cta" href="contacto.html">Contacto</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="contenido" class="cuadriculado">
    <section class="cabecera-pagina">
      <div class="contenedor">
        <h1>Casos</h1>
        <p class="bajada">Tres marcas reales: qué necesitaban, cómo lo encaramos y qué resultados dejó el trabajo.</p>
      </div>
    </section>

    <!-- Marcas con las que trabajé -->
    <section class="seccion seccion--borde" aria-labelledby="t-casos">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <p class="sobretitulo">Casos reales</p>
          <h2 id="t-casos">Marcas con las que trabajé</h2>
        </div>
        <ul class="casos-logos">
          <li><a href="#caso-matafuegos"><img src="img/logo-matafuegos.png" alt="Matafuegos Tandil"></a></li>
          <li><a href="#caso-47street"><img src="img/logo-47street.png" alt="47 Street Tandil"></a></li>
          <li><a href="#caso-fotoya"><img src="img/logo-fotoya.png" alt="Foto Ya Verano"></a></li>
        </ul>
      </div>
    </section>

    <section class="seccion seccion--borde">
      <div class="contenedor">

        <article class="caso" id="caso-matafuegos" aria-labelledby="t-caso1">
          <figure class="fotograma">
            <div class="fotograma__cuadro">
              <video src="img/reel-matafuegos.mp4" autoplay muted loop playsinline preload="metadata" aria-label="Fragmento de un Reel para Matafuegos Tandil"></video>
              <img class="caso__logo" src="img/logo-matafuegos.png" alt="Logo de Matafuegos Tandil">
            </div>
          </figure>
          <div>
            <p class="caso__etiquetas"><span class="etiqueta">Caso 01</span><span class="etiqueta">Industria y Seguridad B2B</span><span class="etiqueta etiqueta--lima">Proyecto en curso</span></p>
            <h2 id="t-caso1">Matafuegos Tandil</h2>
          </div>
          <div class="caso__detalle">
            <div>
              <h3>El desafío</h3>
              <p>Profesionalizar la presencia digital de una PyME familiar con 10 años en Tandil y diferenciar su certificación oficial (Sello IRAM, Norma 3517-II) de la competencia informal.</p>
            </div>
            <div>
              <h3>Estrategia y ejecución</h3>
              <p>Posicionamiento por autoridad técnica: taller propio y capacidad para licitaciones de gran escala. Campañas de Meta Ads enfocadas en consultas B2B, sin saturar.</p>
            </div>
            <div>
              <h3>Impacto y entregables</h3>
              <p><strong>97% del público objetivo local</strong> alcanzado (más de 22.200 personas), piezas institucionales y estructura de publicidad en Meta Ads.</p>
            </div>
          </div>
        </article>

        <article class="caso" id="caso-47street" aria-labelledby="t-caso2">
          <figure class="fotograma">
            <div class="fotograma__cuadro">
              <video src="img/reel-47street.mp4" autoplay muted loop playsinline preload="metadata" aria-label="Fragmento de un Reel para 47 Street Tandil"></video>
              <img class="caso__logo" src="img/logo-47street.png" alt="Logo de 47 Street Tandil">
            </div>
          </figure>
          <div>
            <p class="caso__etiquetas"><span class="etiqueta">Caso 02</span><span class="etiqueta">Retail y Moda Juvenil</span></p>
            <h2 id="t-caso2">47 Street Tandil</h2>
          </div>
          <div class="caso__detalle">
            <div>
              <h3>El desafío</h3>
              <p>Mantener vigente una marca nacional de indumentaria juvenil, adaptada al público de Tandil.</p>
            </div>
            <div>
              <h3>Estrategia y ejecución</h3>
              <p>Lanzamientos de temporada, observación del consumo juvenil en el local y Reels para adolescentes, sin perder la coherencia de marca.</p>
            </div>
            <div>
              <h3>Impacto y entregables</h3>
              <p>Producción audiovisual en el local, cobertura de cada colección y comunicación orgánica con identidad local.</p>
            </div>
          </div>
        </article>

        <article class="caso" id="caso-fotoya" aria-labelledby="t-caso3">
          <figure class="fotograma">
            <div class="fotograma__cuadro">
              <video src="img/reel-fotoya.mp4" autoplay muted loop playsinline preload="metadata" aria-label="Fragmento de un Reel para Foto Ya Verano"></video>
              <img class="caso__logo" src="img/logo-fotoya.png" alt="Logo de Foto Ya Verano">
            </div>
          </figure>
          <div>
            <p class="caso__etiquetas"><span class="etiqueta">Caso 03</span><span class="etiqueta">Lanzamiento de Marca y Turismo</span><span class="etiqueta etiqueta--lima">Temporada Nov. 2025 – Ene. 2026</span></p>
            <h2 id="t-caso3">Foto Ya Verano <span class="caso__lugar">(Mar del Plata)</span></h2>
          </div>
          <div class="caso__detalle">
            <div>
              <h3>El desafío</h3>
              <p>Lanzar desde cero un servicio de fotografía turística en Mar del Plata y conseguir reservas durante la temporada.</p>
            </div>
            <div>
              <h3>Estrategia y ejecución</h3>
              <p>Identidad visual para generar confianza, Reels del detrás de escena y Meta Ads para turistas y residentes.</p>
            </div>
            <div>
              <h3>Impacto y entregables</h3>
              <p><strong>Más de 39.000 visualizaciones y 34.500 cuentas</strong> en el primer mes. Branding completo, piezas audiovisuales y publicidad en Meta Ads.</p>
            </div>
          </div>
        </article>

      </div>
    </section>

  </main>

  <footer class="pie">
    <div class="contenedor">
      <div class="pie__grilla">
        <div>
          <a class="marca" href="index.html">Celina Colombo</a>
          <p>Estrategia digital, contenido audiovisual y Meta Ads para marcas de Tandil y la región.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2>Páginas</h2>
          <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="sobre-mi.html">Sobre mí</a></li>
            <li><a href="servicios.html">Servicios</a></li>
            <li><a href="casos.html">Casos</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </nav>
        <div>
          <h2>Contacto</h2>
          <ul>
            <li><a href="https://wa.me/5492494523694" target="_blank" rel="noopener">WhatsApp 249 452-3694</a></li>
            <li><a href="mailto:celina.colombo15@gmail.com">celina.colombo15@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="pie__legal">
        <p>© <span id="anio">2026</span> Celina Colombo, Tandil, Buenos Aires</p>
      </div>
    </div>
  </footer>

  <script src="js/main.js" defer></script>
</body>
</html>

```


## contacto.html

```html
<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contacto | Celina Colombo</title>
  <meta name="description" content="Escribile a Celina Colombo: WhatsApp 249 452-3694 o celina.colombo15@gmail.com. Tandil, Buenos Aires.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Poppins:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <div class="aviso"><p>Estoy sumando marcas nuevas para 2027. <a href="contacto.html">Escribime y charlamos</a></p></div>

  <header class="encabezado">
    <div class="contenedor encabezado__fila">
      <a class="marca" href="index.html">Celina Colombo</a>
      <nav aria-label="Principal">
        <button class="menu__boton" type="button" aria-expanded="false" aria-controls="menu-lista">
          <span class="menu__icono" aria-hidden="true"></span>
          Menú
        </button>
        <ul class="menu__lista" id="menu-lista">
          <li><a class="menu__enlace" href="index.html">Inicio</a></li>
          <li><a class="menu__enlace" href="sobre-mi.html">Sobre mí</a></li>
          <li><a class="menu__enlace" href="servicios.html">Servicios</a></li>
          <li><a class="menu__enlace" href="casos.html">Casos</a></li>
          <li><a class="menu__enlace menu__enlace--cta" href="contacto.html" aria-current="page">Contacto</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="contenido" class="cuadriculado">
    <section class="cabecera-pagina">
      <div class="contenedor">
        <h1>Contame de tu marca</h1>
        <p class="bajada">Completá el formulario o escribime directo. Respondo de lunes a viernes, en general dentro del día.</p>
      </div>
    </section>

    <section class="seccion seccion--borde">
      <div class="contenedor contacto-grilla">

        <form class="formulario" id="form-contacto" novalidate>
          <p class="ayuda">Los campos sin la aclaración «opcional» son obligatorios.</p>

          <div class="campo">
            <label for="nombre">Tu nombre</label>
            <input id="nombre" name="nombre" type="text" autocomplete="name" required aria-describedby="nombre-error">
            <p class="campo__error" id="nombre-error" aria-live="polite"></p>
          </div>

          <div class="campo">
            <label for="marca">Marca o cuenta de Instagram</label>
            <input id="marca" name="marca" type="text" autocomplete="organization" placeholder="@tumarca" required aria-describedby="marca-ayuda marca-error">
            <p class="ayuda" id="marca-ayuda">Así la miro antes de responderte.</p>
            <p class="campo__error" id="marca-error" aria-live="polite"></p>
          </div>

          <div class="campo">
            <label for="rubro">Rubro o actividad <span class="opcional">(opcional)</span></label>
            <input id="rubro" name="rubro" type="text" placeholder="Indumentaria, gastronomía, servicios profesionales, industria…">
          </div>

          <fieldset class="campo campo--opciones">
            <legend>¿Qué necesitás hoy? <span class="opcional">(opcional, podés elegir varios)</span></legend>
            <div class="opciones">
              <label class="opcion"><input type="checkbox" name="servicios" value="Diagnóstico y estrategia"><span>Diagnóstico y estrategia</span></label>
              <label class="opcion"><input type="checkbox" name="servicios" value="Contenido audiovisual"><span>Contenido audiovisual</span></label>
              <label class="opcion"><input type="checkbox" name="servicios" value="Publicidad en Meta Ads"><span>Publicidad en Meta Ads</span></label>
            </div>
          </fieldset>

          <div class="campo">
            <label for="presupuesto">¿Tenés un presupuesto mensual estimado en mente? <span class="opcional">(opcional)</span></label>
            <select id="presupuesto" name="presupuesto">
              <option>Prefiero charlarlo primero</option>
              <option>Solo producción puntual</option>
              <option>Inversión inicial / marca chica</option>
              <option>Plan integral mensual</option>
            </select>
          </div>

          <div class="campo">
            <label for="mensaje">Contame sobre tu proyecto</label>
            <textarea id="mensaje" name="mensaje" rows="6" required aria-describedby="mensaje-ayuda mensaje-error"></textarea>
            <p class="ayuda" id="mensaje-ayuda">Qué hace tu marca, dónde está hoy en redes y qué te gustaría lograr.</p>
            <p class="campo__error" id="mensaje-error" aria-live="polite"></p>
          </div>

          <div>
            <button class="boton boton--primario" type="submit">Enviar mensaje</button>
          </div>
          <p class="ayuda">Al enviar se abre WhatsApp con tu mensaje armado, listo para mandar.</p>
          <p class="formulario__estado" id="form-estado" role="status" aria-live="polite"></p>
        </form>

        <aside class="contacto-datos" aria-labelledby="t-datos">
          <h2 id="t-datos">Datos de contacto</h2>
          <dl>
            <div>
              <dt>Teléfono y WhatsApp</dt>
              <dd><a href="tel:+5492494523694">249 452-3694</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href="mailto:celina.colombo15@gmail.com">celina.colombo15@gmail.com</a></dd>
            </div>
            <div>
              <dt>Ubicación</dt>
              <dd>Tandil, Buenos Aires. Trabajo presencial en la zona y online con todo el país.</dd>
            </div>
          </dl>
          <a class="boton boton--secundario" href="https://wa.me/5492494523694?text=Hola%20Celina%2C%20te%20escribo%20desde%20tu%20web" target="_blank" rel="noopener">Escribime por WhatsApp</a>
        </aside>

      </div>
    </section>
  </main>

  <footer class="pie">
    <div class="contenedor">
      <div class="pie__grilla">
        <div>
          <a class="marca" href="index.html">Celina Colombo</a>
          <p>Estrategia digital, contenido audiovisual y Meta Ads para marcas de Tandil y la región.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2>Páginas</h2>
          <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="sobre-mi.html">Sobre mí</a></li>
            <li><a href="servicios.html">Servicios</a></li>
            <li><a href="casos.html">Casos</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </nav>
        <div>
          <h2>Contacto</h2>
          <ul>
            <li><a href="https://wa.me/5492494523694" target="_blank" rel="noopener">WhatsApp 249 452-3694</a></li>
            <li><a href="mailto:celina.colombo15@gmail.com">celina.colombo15@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="pie__legal">
        <p>© <span id="anio">2026</span> Celina Colombo, Tandil, Buenos Aires</p>
      </div>
    </div>
  </footer>

  <script src="js/main.js" defer></script>
  <script>
    // Formulario de diagnóstico: arma el mensaje y abre WhatsApp en una pestaña nueva.
    (function () {
      "use strict";
      var WHATSAPP = "5492494523694";
      var form = document.getElementById("form-contacto");
      if (!form) return;
      var estado = document.getElementById("form-estado");

      var reglas = {
        nombre: function (v) {
          return v.trim() ? "" : "Escribí tu nombre para saber cómo llamarte.";
        },
        marca: function (v) {
          return v.trim() ? "" : "Contame el nombre de tu marca o tu cuenta de Instagram.";
        },
        mensaje: function (v) {
          return v.trim().length >= 10
            ? ""
            : "Contame un poco más sobre tu proyecto (al menos 10 caracteres).";
        }
      };

      function validar(campo) {
        var msg = reglas[campo.name](campo.value);
        document.getElementById(campo.id + "-error").textContent = msg;
        if (msg) campo.setAttribute("aria-invalid", "true");
        else campo.removeAttribute("aria-invalid");
        return !msg;
      }

      Object.keys(reglas).forEach(function (nombre) {
        var campo = form.elements[nombre];
        campo.addEventListener("blur", function () { if (campo.value.trim()) validar(campo); });
        campo.addEventListener("input", function () {
          if (campo.getAttribute("aria-invalid") === "true") validar(campo);
        });
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        estado.textContent = "";

        var primeroInvalido = null;
        Object.keys(reglas).forEach(function (nombre) {
          var campo = form.elements[nombre];
          if (!validar(campo) && !primeroInvalido) primeroInvalido = campo;
        });
        if (primeroInvalido) { primeroInvalido.focus(); return; }

        var dato = function (nombre) { return form.elements[nombre].value.trim(); };
        var servicios = Array.prototype.filter
          .call(form.querySelectorAll('input[name="servicios"]'), function (c) { return c.checked; })
          .map(function (c) { return c.value; });

        var lineas = [
          "Hola Celina, soy " + dato("nombre") + ". Te escribo desde tu web.",
          "",
          "Marca / Instagram: " + dato("marca")
        ];
        if (dato("rubro")) lineas.push("Rubro: " + dato("rubro"));
        lineas.push("Qué necesito: " + (servicios.length ? servicios.join(", ") : "Todavía no sé"));
        lineas.push("Presupuesto: " + dato("presupuesto"));
        lineas.push("", "Sobre mi proyecto:", dato("mensaje"));

        var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lineas.join("\n"));
        var ventana = window.open(url, "_blank");
        if (ventana) ventana.opener = null;
        else window.location.href = url; // por si el navegador bloquea la pestaña nueva

        estado.textContent =
          "Listo: se abrió WhatsApp con tu mensaje. Solo te queda tocar Enviar. Si no se abrió, escribime al 249 452-3694.";
      });
    })();
  </script>
</body>
</html>

```


## css/styles.css

```css
/* =========================================================
   Celina Colombo — estilos globales
   Dirección: papel cuadriculado, verde amarillo + verde bosque,
   mezcla de sans gruesa y serif display, etiquetas tipo sticker.
   ========================================================= */

:root {
  /* Color */
  --papel: #FAFAF4;
  --cuadricula: rgba(31, 58, 46, 0.07);
  --superficie: #FFFFFF;
  --texto: #1C211E;
  --texto-2: #4E5A52;
  --bosque: #1F3A2E;          /* color sobrio */
  --bosque-hover: #2B4D3D;
  --lima: #C9DB6A;            /* verde amarillo */
  --lima-claro: #E6EEB4;
  --salvia: #DDE6D3;
  --linea: #1C211E;
  --linea-suave: #D7DDD2;
  --error: #A3312A;

  /* Tipografía */
  --f-serif: "DM Serif Display", Georgia, serif;
  --f-sans: "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif;
  --f-mono: "Space Mono", ui-monospace, "Courier New", monospace;

  --t-xs: 0.75rem;
  --t-sm: 0.875rem;
  --t-base: 1rem;
  --t-lg: 1.125rem;
  --t-xl: 1.5rem;
  --t-2xl: clamp(1.75rem, 1.3rem + 1.6vw, 2.4rem);
  --t-3xl: clamp(2.2rem, 1.4rem + 3vw, 3.4rem);
  --t-4xl: clamp(2.7rem, 1.4rem + 5.6vw, 5.6rem);

  /* Espaciado */
  --e-1: 0.5rem;
  --e-2: 1rem;
  --e-3: 1.5rem;
  --e-4: 2rem;
  --e-5: 3rem;
  --e-6: 4.5rem;
  --e-7: 6.5rem;

  --ancho: 72rem;
  --ancho-texto: 40rem;
  --radio: 14px;
  --radio-chico: 8px;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---------- Base ---------- */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--papel);
  color: var(--texto);
  font-family: var(--f-sans);
  font-size: var(--t-base);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

/* Papel cuadriculado */
.cuadriculado {
  background-color: var(--papel);
  background-image:
    linear-gradient(var(--cuadricula) 1px, transparent 1px),
    linear-gradient(90deg, var(--cuadricula) 1px, transparent 1px);
  background-size: 28px 28px;
}

img { max-width: 100%; height: auto; display: block; }

h1, h2, h3 {
  font-family: var(--f-serif);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.01em;
  margin: 0 0 var(--e-2);
  text-wrap: balance;
}
h1 { font-size: var(--t-4xl); }
h2 { font-size: var(--t-3xl); }
h3 { font-size: var(--t-xl); line-height: 1.2; }

p { margin: 0 0 var(--e-2); max-width: var(--ancho-texto); }

a { color: var(--bosque); text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
a:hover { color: var(--bosque-hover); text-decoration-thickness: 2px; }

:focus-visible { outline: 3px solid var(--bosque); outline-offset: 3px; border-radius: 4px; }

.skip-link {
  position: absolute; left: var(--e-2); top: -4rem;
  background: var(--bosque); color: #fff;
  padding: var(--e-1) var(--e-2); z-index: 100; border-radius: var(--radio-chico);
}
.skip-link:focus { top: var(--e-2); color: #fff; }

.visually-hidden {
  position: absolute !important; width: 1px; height: 1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}

.contenedor { width: 100%; max-width: var(--ancho); margin-inline: auto; padding-inline: var(--e-2); }
@media (min-width: 768px) { .contenedor { padding-inline: var(--e-4); } }

/* ---------- Etiquetas tipo sticker ---------- */
.etiqueta {
  display: inline-block;
  font-family: var(--f-mono);
  font-size: var(--t-xs);
  line-height: 1.4;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  background: var(--salvia);
  color: var(--bosque);
  padding: 0.35rem 0.65rem;
  border-radius: 3px;
}
.etiqueta--lima { background: var(--lima); color: var(--texto); }
.etiqueta--girada { transform: rotate(-3deg); }

.sobretitulo {
  font-family: var(--f-mono);
  font-size: var(--t-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--texto-2);
  margin-bottom: var(--e-2);
}

/* ---------- Barra de aviso ---------- */
.aviso {
  background: var(--lima);
  color: var(--texto);
  text-align: center;
  font-size: var(--t-sm);
  font-weight: 500;
  padding: 0.5rem var(--e-2);
}
.aviso p { margin: 0 auto; max-width: none; }
.aviso a { color: var(--texto); font-weight: 600; }

/* ---------- Encabezado y menú ---------- */
.encabezado {
  position: sticky;
  top: 0;
  z-index: 40;
  padding-block: var(--e-2);
  padding-inline: var(--e-1);
}
.encabezado__fila {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-2);
  min-height: 4rem;
  background: var(--superficie);
  border: 1.5px solid var(--linea);
  border-radius: var(--radio);
  padding-inline: var(--e-2) var(--e-1);
  max-width: calc(var(--ancho) - 2 * var(--e-4));
}
@media (min-width: 768px) { .encabezado__fila { padding-inline: var(--e-3) var(--e-1); } }

.marca {
  font-family: var(--f-serif);
  font-size: clamp(0.95rem, 0.7rem + 1.2vw, 1.45rem);
  line-height: 1;
  color: var(--texto);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  white-space: nowrap;
  padding-block: var(--e-1);
}
.marca:hover { color: var(--texto); }

.menu__boton {
  display: inline-flex; align-items: center; gap: var(--e-1);
  min-height: 44px; padding: 0 var(--e-2);
  border: 1.5px solid var(--linea); border-radius: 999px;
  background: var(--superficie); color: var(--texto);
  font: inherit; font-size: var(--t-sm); font-weight: 600; cursor: pointer;
}
.menu__icono {
  width: 18px; height: 12px; position: relative;
  border-top: 2px solid currentColor; border-bottom: 2px solid currentColor;
}
.menu__icono::after {
  content: ""; position: absolute; left: 0; right: 0; top: 3px;
  border-top: 2px solid currentColor;
}

.menu__lista { list-style: none; margin: 0; padding: 0; }

.menu__enlace {
  display: flex; align-items: center;
  min-height: 44px; padding: 0 var(--e-2);
  color: var(--texto); text-decoration: none;
  font-family: var(--f-mono); font-size: var(--t-sm);
  text-transform: uppercase; letter-spacing: 0.04em;
  border-radius: 999px;
  transition: background-color 150ms var(--ease-out);
}
.menu__enlace:hover { background: var(--salvia); color: var(--texto); }
.menu__enlace[aria-current="page"] { background: var(--lima-claro); font-weight: 700; }

/* Botón píldora con punto, como CTA */
.menu__enlace--cta,
.boton {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.6rem;
  min-height: 46px; padding: 0 1.4rem;
  border: 1.5px solid var(--linea); border-radius: 999px;
  background: var(--superficie); color: var(--texto);
  font-family: var(--f-sans); font-size: 0.95rem; font-weight: 600;
  text-transform: none; letter-spacing: 0;
  text-decoration: none; cursor: pointer;
  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out), transform 100ms var(--ease-out);
}
.menu__enlace--cta::before,
.boton::before {
  content: ""; width: 10px; height: 10px; border-radius: 50%;
  background: var(--lima); border: 1px solid var(--bosque); flex: none;
}
.menu__enlace--cta:hover,
.boton:hover { background: var(--lima); color: var(--texto); text-decoration: none; }
.menu__enlace--cta:hover::before,
.boton:hover::before { background: var(--bosque); }
.boton:active { transform: scale(0.98); }
.menu__enlace--cta[aria-current="page"] { background: var(--lima); font-weight: 600; }

.boton--primario { background: var(--bosque); color: #fff; border-color: var(--bosque); }
.boton--primario:hover { background: var(--bosque-hover); color: #fff; }
.boton--primario:hover::before { background: var(--lima); }

.acciones { display: flex; flex-wrap: wrap; gap: var(--e-2); margin-top: var(--e-3); }

@media (max-width: 899px) {
  .menu__lista {
    position: absolute; left: -1.5px; right: -1.5px; top: calc(100% + 6px);
    background: var(--superficie);
    border: 1.5px solid var(--linea); border-radius: var(--radio);
    padding: var(--e-1); display: grid; gap: 2px;
  }
  .menu__lista[hidden] { display: none; }
  .menu__enlace--cta { margin-top: var(--e-1); width: 100%; }
}
@media (min-width: 900px) {
  .menu__boton { display: none; }
  .menu__lista, .menu__lista[hidden] { display: flex; gap: 2px; align-items: center; }
  .menu__enlace--cta { margin-left: var(--e-1); }
}

/* ---------- Fotos (placeholders) ---------- */
.fotograma { margin: 0; }
.fotograma__cuadro {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--radio);
  overflow: hidden;
  display: grid; place-items: center;
  background-color: var(--salvia);
  background-image:
    linear-gradient(rgba(31,58,46,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(31,58,46,0.08) 1px, transparent 1px);
  background-size: 20px 20px;
  color: var(--bosque);
}
.fotograma__cuadro img,
.fotograma__cuadro video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.fotograma__marcador {
  font-family: var(--f-mono); font-size: var(--t-xs);
  text-align: center; padding: var(--e-1) var(--e-2);
  background: var(--papel); border: 1px dashed var(--bosque);
  border-radius: 4px; max-width: 80%;
}
.fotograma figcaption {
  font-family: var(--f-mono); font-size: var(--t-xs);
  color: var(--texto-2); padding-top: var(--e-1);
  display: flex; justify-content: space-between; gap: var(--e-2);
}

/* ---------- Secciones ---------- */
.seccion { padding-block: var(--e-6); }
@media (min-width: 768px) { .seccion { padding-block: var(--e-7); } }
.seccion--borde { border-top: 1.5px solid var(--linea); }
.seccion--superficie { background: var(--superficie); }

.bajada { font-size: var(--t-lg); color: var(--texto-2); max-width: 38rem; }

.cabecera-seccion { display: grid; gap: var(--e-2); margin-bottom: var(--e-5); }
.cabecera-seccion--centro { text-align: center; justify-items: center; }
.cabecera-seccion--centro p { margin-inline: auto; }

/* ---------- Hero ---------- */
.hero {
  position: relative;
  text-align: center;
  padding-top: var(--e-6);
  padding-bottom: var(--e-6);
  margin-top: calc(-4rem - 2 * var(--e-2)); /* el cuadriculado pasa por detrás del menú */
  padding-top: calc(4rem + 2 * var(--e-2) + var(--e-5));
}
.hero h1 { margin: 0 auto var(--e-3); max-width: 18ch; line-height: 0.98; }
.hero h1 .hero__sans { font-size: 1.08em; }
.hero__sans {
  display: inline-block;
  font-family: var(--f-sans);
  font-weight: 700;
  letter-spacing: -0.04em;
  background: linear-gradient(var(--lima), var(--lima)) no-repeat 0 0 / 100% 100%;
  padding: 0 0.15em 0.04em;
  border-radius: 4px;
  line-height: 1.05;
}
.hero__serif { display: block; margin-top: 0.12em; }
.hero .bajada { margin: 0 auto; }
.hero .sobretitulo { margin-inline: auto; }
.hero .acciones { justify-content: center; }
.hero__sticker { position: absolute; display: none; }
@media (min-width: 900px) {
  .hero__sticker { display: inline-block; }
  .hero__sticker--1 { left: 6%; top: 52%; transform: rotate(-4deg); }
  .hero__sticker--2 { right: 7%; top: 30%; transform: rotate(3deg); }
}
@media (prefers-reduced-motion: no-preference) {
  .hero__sans { animation: resaltar 900ms var(--ease-out) 200ms both; }
  @keyframes resaltar {
    from { background-size: 0% 100%; }
    to   { background-size: 100% 100%; }
  }
}

/* ---------- Cinta que se desplaza ---------- */
.cinta {
  background: var(--lima);
  border-block: 1.5px solid var(--linea);
  overflow: hidden;
  white-space: nowrap;
  font-family: var(--f-mono);
  font-size: var(--t-sm);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding-block: 0.7rem;
}
.cinta__pista { display: inline-flex; }
.cinta__pista span { padding-inline: 1.25rem; }
@media (prefers-reduced-motion: no-preference) {
  .cinta__pista { animation: cinta 40s linear infinite; }
  @keyframes cinta { to { transform: translateX(-50%); } }
}

/* ---------- Tarjetas de servicios ---------- */
.grilla { display: grid; gap: var(--e-3); }
@media (min-width: 768px) {
  .grilla--2 { grid-template-columns: repeat(2, 1fr); }
  .grilla--3 { grid-template-columns: repeat(3, 1fr); }
}

.tarjeta {
  display: flex; flex-direction: column;
  border: 1.5px solid var(--linea);
  border-radius: var(--radio);
  overflow: hidden;
  background: var(--superficie);
}
.tarjeta__cuerpo {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  text-align: center; gap: var(--e-1);
  padding: var(--e-4) var(--e-3);
}
.tarjeta__cuerpo h3 { font-family: var(--f-sans); font-weight: 600; font-size: var(--t-lg); letter-spacing: -0.01em; margin: 0; }
.tarjeta__cuerpo p { font-size: 0.925rem; margin: 0; flex: 1; }
.tarjeta__cuerpo .boton { margin-top: var(--e-2); min-height: 40px; font-size: var(--t-sm); }
.tarjeta--lima .tarjeta__cuerpo { background: var(--lima); }
.tarjeta--salvia .tarjeta__cuerpo { background: var(--salvia); }
.tarjeta--bosque .tarjeta__cuerpo { background: var(--bosque); color: #fff; }
.tarjeta--bosque .tarjeta__cuerpo p { color: #E4EBE6; }


/* ---------- Dos columnas ---------- */
.dos-columnas { display: grid; gap: var(--e-4); align-items: center; }
@media (min-width: 900px) { .dos-columnas { grid-template-columns: 1fr 1fr; gap: var(--e-6); } }
.dos-columnas .fotograma__cuadro { aspect-ratio: 4 / 5; }

/* Franja corta "Sobre mí" en Inicio: foto chica + frase + botón */
.franja-sobre { display: grid; gap: var(--e-3); align-items: center; }
.franja-sobre .fotograma { max-width: 14rem; }
.franja-sobre .fotograma__cuadro { aspect-ratio: 1 / 1; }
.franja-sobre h2 { font-size: var(--t-2xl); max-width: 22ch; }
.franja-sobre .acciones { margin-top: var(--e-2); }
@media (min-width: 768px) { .franja-sobre { grid-template-columns: 14rem 1fr; gap: var(--e-5); } }

/* ---------- Servicios (detalle) ---------- */
.servicio {
  display: grid; gap: var(--e-3);
  padding: var(--e-4) var(--e-3);
  margin-bottom: var(--e-4);
  background: var(--superficie);
  border: 1.5px solid var(--linea);
  border-radius: var(--radio);
}
@media (min-width: 900px) { .servicio { grid-template-columns: 4fr 8fr; gap: var(--e-5); padding: var(--e-5); } }
.servicio h2 { font-size: var(--t-2xl); }
.servicio > div:first-child p { color: var(--texto-2); }
.servicio__lista { list-style: none; padding: 0; margin: var(--e-3) 0 0; display: grid; gap: var(--e-2); }
.servicio__lista li { padding-left: 1.5rem; position: relative; max-width: var(--ancho-texto); }
.servicio__lista li::before {
  content: ""; position: absolute; left: 0; top: 0.55em;
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--lima); border: 1px solid var(--bosque);
}

/* Embudo: secuencia real, numerada */
.embudo { list-style: none; counter-reset: fase; padding: 0; margin: var(--e-4) 0 0; display: grid; gap: var(--e-1); }
.embudo li {
  counter-increment: fase;
  display: grid; grid-template-columns: 2.75rem 1fr; gap: var(--e-2);
  padding: var(--e-2); border-radius: var(--radio-chico);
  background: var(--papel); border: 1px solid var(--linea-suave);
}
.embudo li:nth-child(1) { background: var(--lima-claro); }
.embudo li:nth-child(2) { background: var(--salvia); }
.embudo li::before {
  content: counter(fase);
  display: grid; place-items: center;
  width: 2.25rem; height: 2.25rem; border-radius: 50%;
  background: var(--bosque); color: #fff;
  font-family: var(--f-mono); font-weight: 700;
}
.embudo h3 { font-family: var(--f-sans); font-size: var(--t-lg); font-weight: 600; margin-bottom: 0.15rem; }
.embudo p { margin: 0; color: var(--texto-2); }

/* ---------- Casos ---------- */
.caso {
  display: grid; gap: var(--e-3);
  padding: var(--e-3);
  margin-bottom: var(--e-4);
  background: var(--superficie);
  border: 1.5px solid var(--linea);
  border-radius: var(--radio);
}
@media (min-width: 768px) { .caso { padding: var(--e-4); } }
.caso .fotograma__cuadro { aspect-ratio: 5 / 2; }
@media (min-width: 768px) { .caso .fotograma__cuadro { aspect-ratio: 4 / 1; } }
/* Logo de la marca: centrado, sin ocupar todo el recuadro */
.fotograma__cuadro img.caso__logo {
  position: absolute; inset: auto; z-index: 1;
  left: 50%; top: 50%; transform: translate(-50%, -50%);
  width: auto; height: 70%; max-width: 40%;
  object-fit: contain;
  background: var(--superficie);
  border: 1.5px solid var(--linea);
  border-radius: var(--radio-chico);
  padding: 0.6rem 1rem;
}
/* Si el caso ya tiene foto o video, el logo pasa a la esquina para no taparlo */
.fotograma__cuadro:has(img:not(.caso__logo):not(.sin-foto)) img.caso__logo,
.fotograma__cuadro:has(video:not(.sin-video)) img.caso__logo {
  left: var(--e-2); top: auto; bottom: var(--e-2); transform: none;
  height: 42%; max-width: 40%; padding: 0.4rem 0.7rem;
}
.caso__rubro { margin-bottom: var(--e-1); }
.caso__detalle { display: grid; gap: var(--e-3); }
@media (min-width: 768px) { .caso__detalle { grid-template-columns: repeat(3, 1fr); } }
.caso__detalle h3 { font-family: var(--f-mono); font-size: var(--t-xs); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: var(--e-1); }
.caso__detalle p { color: var(--texto-2); margin: 0; }

.caso__etiquetas { display: flex; flex-wrap: wrap; gap: var(--e-1); margin-bottom: var(--e-2); }
.caso h2 { font-size: var(--t-2xl); margin: 0; }
.caso__lugar { font-family: var(--f-sans); font-size: 0.5em; color: var(--texto-2); letter-spacing: 0; white-space: nowrap; }
/* Si la foto todavía no está cargada en img/, se oculta y queda el fondo cuadriculado */
.fotograma__cuadro img.sin-foto,
.fotograma__cuadro video.sin-video { display: none; }

/* ---------- Casos: fila de logos ---------- */
.casos-logos {
  list-style: none; padding: 0; margin: 0;
  display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--e-2);
}
.casos-logos a {
  display: flex; align-items: center; justify-content: center;
  height: 100%; min-height: 6rem; padding: var(--e-2);
  background: var(--superficie);
  border: 1.5px solid var(--linea); border-radius: var(--radio-chico);
  transition: transform 0.2s ease, background-color 0.2s ease;
}
.casos-logos a:hover, .casos-logos a:focus-visible { transform: translateY(-3px); background: var(--lima-claro); }
.casos-logos img { max-height: 4.5rem; max-width: min(100%, 9rem); width: auto; height: auto; object-fit: contain; }
@media (max-width: 520px) {
  .casos-logos { gap: var(--e-1); }
  .casos-logos a { min-height: 4.5rem; padding: var(--e-1); }
  .casos-logos img { max-height: 3rem; }
}

/* ---------- Sobre mí ---------- */
.datos { list-style: none; padding: 0; margin: 0; display: grid; }
.datos li { display: grid; gap: 0.25rem; padding: var(--e-2) 0; border-top: 1.5px solid var(--linea); }
.datos li:last-child { border-bottom: 1.5px solid var(--linea); }
@media (min-width: 600px) { .datos li { grid-template-columns: 11rem 1fr; gap: var(--e-3); } }
.datos strong { font-family: var(--f-mono); font-size: var(--t-xs); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700; padding-top: 0.2rem; }
.datos span { color: var(--texto-2); }

/* Frase con nota tachada al costado (Sobre mí) */
.frase-tachada { display: flex; flex-wrap: wrap; align-items: center; gap: var(--e-1) var(--e-3); }
.frase-tachada p { margin: 0; flex: 1 1 16rem; }
.frase-tachada__nota {
  flex: none;
  font-family: var(--f-mono); font-size: var(--t-sm);
  text-transform: uppercase; letter-spacing: 0.04em;
  color: var(--texto-2);
  text-decoration-thickness: 2px; text-decoration-color: var(--bosque);
  background: var(--lima-claro);
  padding: 0.3rem 0.6rem; border-radius: 3px;
  transform: rotate(-4deg);
}

/* ---------- Cabecera de páginas internas ---------- */
.cabecera-pagina { text-align: center; padding-block: var(--e-5) var(--e-6); }
.cabecera-pagina h1 { max-width: 18ch; margin-inline: auto; }
.cabecera-pagina .bajada { margin-inline: auto; }

/* ---------- Bloque CTA final ---------- */
.cta-final {
  background: var(--lima);
  border-top: 1.5px solid var(--linea);
  text-align: center;
  padding-block: var(--e-6);
}
.cta-final h2 { max-width: 22ch; margin-inline: auto; }
.cta-final p { margin-inline: auto; }
.cta-final .acciones { justify-content: center; }

/* ---------- Contacto ---------- */
.contacto-grilla { display: grid; gap: var(--e-5); align-items: start; }
@media (min-width: 900px) { .contacto-grilla { grid-template-columns: 7fr 5fr; gap: var(--e-6); } }

.formulario {
  display: grid; gap: var(--e-3);
  background: var(--superficie);
  border: 1.5px solid var(--linea);
  border-radius: var(--radio);
  padding: var(--e-3);
}
@media (min-width: 768px) { .formulario { padding: var(--e-4); } }
.campo { display: grid; gap: 0.375rem; }
.campo label { font-weight: 600; font-size: 0.95rem; }
.campo .opcional { font-weight: 400; color: var(--texto-2); }
.ayuda { font-size: var(--t-sm); color: var(--texto-2); margin: 0; }

.campo input, .campo select, .campo textarea {
  width: 100%; min-height: 48px;
  padding: 0.75rem 0.875rem;
  font: inherit; font-size: 1rem; color: var(--texto);
  background: var(--papel);
  border: 1.5px solid #9AA59D; border-radius: var(--radio-chico);
  transition: border-color 150ms var(--ease-out);
}
.campo textarea { min-height: 9rem; resize: vertical; }
.campo select {
  appearance: none;
  background-image: linear-gradient(45deg, transparent 50%, var(--texto) 50%), linear-gradient(135deg, var(--texto) 50%, transparent 50%);
  background-position: calc(100% - 20px) 50%, calc(100% - 15px) 50%;
  background-size: 5px 5px; background-repeat: no-repeat; padding-right: 2.5rem;
}
.campo input:hover, .campo select:hover, .campo textarea:hover { border-color: var(--texto); }
.campo input:focus-visible, .campo select:focus-visible, .campo textarea:focus-visible { outline-offset: 1px; border-color: var(--bosque); }
.campo [aria-invalid="true"] { border-color: var(--error); border-width: 2px; }
.campo__error { color: var(--error); font-size: var(--t-sm); font-weight: 500; margin: 0; }
.campo__error:empty { display: none; }

.formulario__estado { margin: 0; padding: var(--e-2); border-radius: var(--radio-chico); background: var(--lima-claro); }
.formulario__estado:empty { display: none; }

/* Casillas de "¿Qué necesitás hoy?" con forma de pastilla */
.campo--opciones { border: 0; padding: 0; margin: 0; min-width: 0; }
.campo--opciones legend { font-weight: 600; font-size: 0.95rem; padding: 0; margin-bottom: 0.375rem; }
.opciones { display: flex; flex-wrap: wrap; gap: var(--e-1); }
.opcion { position: relative; cursor: pointer; }
.opcion input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.opcion span {
  display: inline-flex; align-items: center; gap: 0.5rem;
  min-height: 44px; padding: 0.5rem 1rem;
  background: var(--superficie);
  border: 1.5px solid #9AA59D; border-radius: 999px;
  font-size: 0.925rem; font-weight: 500;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.opcion span::before {
  content: ""; flex: none; width: 14px; height: 14px; border-radius: 4px;
  border: 1.5px solid var(--bosque); background: var(--superficie);
}
.opcion:hover span { border-color: var(--texto); }
.opcion input:checked + span { background: var(--lima-claro); border-color: var(--bosque); }
.opcion input:checked + span::before {
  background: var(--bosque) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2 5 8.6l4.5-5' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 10px no-repeat;
}
.opcion input:focus-visible + span { outline: 2px solid var(--bosque); outline-offset: 2px; }

.contacto-datos {
  background: var(--bosque); color: #fff;
  border-radius: var(--radio);
  padding: var(--e-4) var(--e-3);
}
.contacto-datos h2 { font-size: var(--t-2xl); color: #fff; }
.contacto-datos dl { margin: 0 0 var(--e-3); display: grid; gap: var(--e-2); }
.contacto-datos dt { font-family: var(--f-mono); font-size: var(--t-xs); text-transform: uppercase; letter-spacing: 0.06em; color: var(--lima); }
.contacto-datos dd { margin: 0; font-size: var(--t-lg); overflow-wrap: anywhere; }
.contacto-datos dd a { color: #fff; }
.contacto-datos dd a:hover { color: var(--lima); }
.contacto-datos .boton { background: var(--lima); border-color: var(--lima); }
.contacto-datos .boton::before { background: var(--bosque); }
.contacto-datos .boton:hover { background: #fff; }
.contacto-datos :focus-visible { outline-color: var(--lima); }

/* ---------- Pie ---------- */
.pie {
  background: var(--bosque); color: #E4EBE6;
  padding-block: var(--e-5) var(--e-4);
  font-size: 0.95rem;
}
.pie__grilla { display: grid; gap: var(--e-4); }
@media (min-width: 768px) { .pie__grilla { grid-template-columns: 2fr 1fr 1fr; } }
.pie .marca { display: inline-block; margin-bottom: var(--e-1); color: #fff; font-size: clamp(1.4rem, 1rem + 1.5vw, 1.9rem); white-space: normal; }
.pie p { color: #C9D4CC; }
.pie h2 { font-family: var(--f-mono); font-size: var(--t-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--lima); margin-bottom: var(--e-1); }
.pie ul { list-style: none; padding: 0; margin: 0; }
.pie li a { display: inline-flex; align-items: center; min-height: 36px; color: #fff; text-decoration: none; }
.pie li a:hover { color: var(--lima); text-decoration: underline; }
.pie :focus-visible { outline-color: var(--lima); }
.pie__legal { margin-top: var(--e-4); padding-top: var(--e-2); border-top: 1px solid rgba(255,255,255,0.2); font-family: var(--f-mono); font-size: var(--t-xs); }
.pie__legal p { margin: 0; max-width: none; color: #C9D4CC; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
}

```


## js/main.js

```js
// Menú mobile, año del footer y fotos o videos pendientes.
(function () {
  "use strict";

  // ---------- Menú ----------
  var boton = document.querySelector(".menu__boton");
  var lista = document.getElementById("menu-lista");
  var escritorio = window.matchMedia("(min-width: 900px)");

  function cerrarMenu() {
    if (!boton || !lista) return;
    boton.setAttribute("aria-expanded", "false");
    lista.hidden = true;
  }

  function sincronizarMenu() {
    if (!lista) return;
    if (escritorio.matches) {
      lista.hidden = false;
    } else if (boton.getAttribute("aria-expanded") !== "true") {
      lista.hidden = true;
    }
  }

  if (boton && lista) {
    boton.addEventListener("click", function () {
      var abierto = boton.getAttribute("aria-expanded") === "true";
      boton.setAttribute("aria-expanded", String(!abierto));
      lista.hidden = abierto;
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
        cerrarMenu();
        boton.focus();
      }
    });

    escritorio.addEventListener("change", sincronizarMenu);
    sincronizarMenu();
  }

  // ---------- Año ----------
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  // ---------- Fotos que todavía no están en img/ ----------
  // Si una foto no existe, se oculta y queda el recuadro cuadriculado de fondo.
  Array.prototype.forEach.call(document.querySelectorAll(".fotograma__cuadro img"), function (img) {
    function ocultar() { img.classList.add("sin-foto"); }
    if (img.complete && img.naturalWidth === 0) ocultar();
    else img.addEventListener("error", ocultar);
  });

  // ---------- Reels de los casos que todavía no están en img/ ----------
  // Si el .mp4 no existe, se oculta y queda el fondo cuadriculado con el logo centrado.
  Array.prototype.forEach.call(document.querySelectorAll(".fotograma__cuadro video"), function (video) {
    function ocultar() { video.classList.add("sin-video"); }
    if (video.error || video.networkState === video.NETWORK_NO_SOURCE) ocultar();
    else video.addEventListener("error", ocultar);
  });

  // El formulario de contacto (WhatsApp) está en un script dentro de contacto.html.
})();

```
