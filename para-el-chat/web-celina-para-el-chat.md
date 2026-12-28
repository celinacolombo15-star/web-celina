# Web de Celina Colombo — contexto completo para seguir trabajando

Este archivo tiene todo lo necesario para entender mi sitio web: el contexto del proyecto, las decisiones tomadas y el código completo de la landing (index.html), el CSS y el JS.

**Qué te pido:** usalo como referencia para asesorarme sobre diseño, textos, estructura, fotos y publicación. Respondé en español. Si proponés cambios, decime en qué página y en qué bloque van, y respetá la estética actual (papel cuadriculado, serif editorial, verde bosque y resaltado lima).

---


## Memoria del proyecto (memory.md)

# Memoria del proyecto

Información acumulada sobre el sitio de Celina Colombo. Se actualiza cada vez que Celina dice "recordá que..." o "guardá que...".

## Proyecto
- Sitio web profesional para Celina Colombo, marketer digital freelance (Tandil).
- Versión activa en `main` (09/12/2026): landing de una sola página, todo en `index.html`, con este orden: Hero (+ cinta) → Qué hago (`#servicios`) → Sobre mí (`#sobre-mi`) → Casos (`#casos`) → Contacto (`#contacto`). Casos va al final, justo antes de Contacto (09/12/2026). Se eliminaron sobre-mi.html, servicios.html, casos.html y contacto.html de `main`.
- La versión anterior de 5 páginas quedó congelada en la rama `backup-5-paginas` y en el tag `v1-multipagina` (commit 57572e2). No tocarlos.

## Contenido
- Matafuegos: campaña de reconocimiento en Meta Ads, abril de 2026. Datos reales del Administrador de anuncios: 22.719 personas alcanzadas, inversión $17.957,51, 38.490 impresiones, frecuencia 1,7. Ojo: $790,42 es el costo cada mil personas alcanzadas, NO el CPM (el CPM, sobre impresiones, es de unos $467). En la web va "$467 CPM promedio optimizado" (elegido por Celina, 28/12/2026).
- Aviso de arriba (09/12/2026): "Estoy sumando proyectos para 2027. Escribime y charlamos".
- Sobre mí (09/12/2026): se sacaron la frase "Hoy me enfoco en crear estrategias únicas…" y la etiqueta tachada "fórmulas definitivas"; después de "…hasta el último detalle." va un párrafo sobre el trabajo actual: contenido y estrategias digitales para marcas comerciales e institucionales, sin nombrar agencias (28/12/2026). Rubros: indumentaria, marca personal, cuidado personal, gastronomía, turismo, industria y pymes.
- Formulario (09/12/2026): la pregunta del select es "¿Qué tipo de servicio buscás? (opcional)", con las mismas opciones de antes; en el WhatsApp sale como "Servicio que busco:".
- No usar "documental" ni "mirada documental" (09/12/2026): puede sonar aburrido y el contenido es para que funcione en redes. En su lugar usar frases que ya están en la web: "estética cinematográfica" o "sin poses forzadas".
- Al pedir cambios de servicio o enfoque, Celina prefiere reutilizar textos existentes (reordenar, fusionar, recortar) antes que escribir nuevos; si falta una frase, marcar [FALTA TEXTO] y avisar. Mostrar "texto actual → texto propuesto" y esperar su ok.
- "Negocio" y "marca" (09/12/2026): Celina trabaja sobre todo con negocios locales, que muchas veces no son marcas. Mezclar las dos palabras según el contexto y, ante la duda, preferir "negocio". "Marca" queda para lo propio de una marca (coherencia de marca, marca personal, marca nacional, logos).
- Nunca usar la palabra "pauta" (08/12/2026): decir "publicidad digital" o "publicidad en Meta Ads", según el contexto. Aplica a la web y a cualquier texto. Excepción aprobada por Celina (09/12/2026): la etiqueta del paso 3 "Lo pauto y te muestro los números".
- Servicio único (09/12/2026): la landing se centra en Publicidad en Meta Ads con contenido audiovisual propio. En Qué hago hay una sola tarjeta ancha, "Contenido audiovisual y Meta Ads", armada con los textos que ya existían: cómo arranca (entrevista en profundidad, tiempo en tu espacio y análisis de redes, competencia y público), las piezas de contenido y las campañas con reporte mensual. "Diagnóstico y estrategia" ya no es un servicio aparte. Los tres párrafos van como pasos numerados (estilo .embudo): 1. Entiendo tu negocio, 2. Lo filmo ("Piezas audiovisuales y creativos diseñados para frenar el scroll…"; "sin poses forzadas" queda solo en el título de la sección), 3. Lo pauto y te muestro los números, 4. Programación y publicación mensual opcional (28/12/2026). Título de la sección: "Ordenamos qué decir, lo filmamos sin poses forzadas y lo llevamos a quien te está buscando."; subtítulo: "Un sistema pensado para proyectos con identidad propia."
- Decisión 05/12/2026: ya no se ofrece Community Management. No volver a incluirlo en ningún texto (tampoco "Social Media Manager"). Lo único que se ofrece de esa parte, como opcional, es la programación y publicación mensual para quien no tiene equipo interno (28/12/2026).
- Sin testimonios (decisión 05/12/2026): se sacaron de la Home y de Casos.
- Casos reales (28/12/2026): grilla de 3 tarjetas con imagen 4:5, etiqueta de rol, título, bajada corta y bloque de datos en CSS. 1. Matafuegos Tandil (3 métricas), 2. Herrería El Cerro (3 pilares del sistema: 01, 02, 03), 3. 47 Street Tandil (mini-carrusel con dos placas). Sin logos sueltos, sin capturas de Ads Manager y sin videos. Foto Ya Verano salió de Casos.
- Logotipo de texto: "CELINA COLOMBO" (en mayúsculas, serif), en el menú y el footer. Marca personal, no "Doble Hemisferio".
- En el formulario, "¿Qué necesitás hoy?" tiene tres opciones: "Contenido audiovisual", "Publicidad en Meta Ads" y "Programación y publicación" (28/12/2026).
- Diferencial: análisis sociológico + estética cinematográfica, enfocado en negocios construidos sobre la base de lo humano ("no vendo packs de contenido").
- Footer sin Instagram: solo WhatsApp (pestaña nueva) y mail.
- Contacto: Celina Colombo, tel/WhatsApp 249 452-3694 (+54 9 249 452-3694), celina.colombo15@gmail.com, Tandil.
- No inventar métricas ni testimonios: se marcan como [COMPLETAR].

## Diseño
- Rediseño (29/11/2026) inspirado en una referencia de comunidad de social media marketers: papel cuadriculado, menú en caja con borde, botones píldora con punto, etiquetas tipo sticker en mono, cinta que se desplaza, tarjetas de color (las de Servicios en la Home ya no llevan foto, 08/12/2026).
- Paleta: papel #FAFAF4, verde amarillo #C9DB6A (y claro #E6EEB4), verde bosque #1F3A2E (color sobrio), salvia #DDE6D3, texto #1C211E.
- Tipografías: DM Serif Display (títulos), Poppins (texto y palabra resaltada del hero), Space Mono (etiquetas y menú).
- Sin emojis decorativos. Fotos con bordes redondeados (ya no formato cine).

## Estructura y navegación
- La sección Qué hago no lleva sobretítulo (se sacó "Qué hago por tu marca", 09/12/2026). El sobretítulo del hero es "Estrategia · Producción · Meta Ads" (para no repetir "contenido" del titular). El hero no lleva botón "Escribime" (09/12/2026).
- En "Con qué trabajo" el orden es: Grabación, Edición, Organización, Publicidad digital, Rubros.
- Menú y footer con anclas internas, en el mismo orden que la página: Qué hago (#servicios), Sobre mí (#sobre-mi), Casos (#casos) y botón Contacto (#contacto). El logo lleva a #inicio. En el celular, el menú se cierra al tocar una sección.

## Técnico
- HTML + CSS + JS sin frameworks: `css/styles.css`, `js/main.js`, `img/` para fotos.
- Formulario de contacto (08/12/2026): nombre, marca o Instagram, rubro (opcional), qué necesita (casillas, se pueden marcar varios servicios), presupuesto mensual estimado (opcional: Prefiero charlarlo primero / Solo producción puntual / Inversión inicial / marca chica / Plan integral mensual) y mensaje. Queda preparado para sumar un cotizador más adelante. Abre WhatsApp en pestaña nueva con el mensaje armado; el script está dentro de `contacto.html`.
- Vista previa local: servidor PowerShell `.claude/serve.ps1` (configuración `web-celina` en `.claude/launch.json`), en http://localhost:8080.
- Carrusel de 47 Street: se desliza con el dedo (scroll-snap); flechas y lista de placas se manejan en `js/main.js` (atributo `data-carrusel`).

## Preferencias de trabajo
- Responder siempre en español.
- Cambiar solo lo que Celina indica; todo lo demás queda igual.

## Decisiones y pendientes
- Los logos de casos (img/logo-*.png) ya no se muestran en la web; los archivos siguen en img/.
- Imágenes de casos (28/12/2026): img/matafuegos-tandil.jpg, img/el-cerro-herreria.jpg, img/47-street-1.jpg y img/47-street-2.jpg, en 900×1125 (4:5). Los originales están en la raíz (con doble extensión, ej. .jpg.png) y no se suben a GitHub.
- img/caso-fotoya.jpg (Celina en la playa con su cámara; es el mismo archivo que foto-mia-grabando.webp) es la foto del bloque Sobre mí, en 4:3.
- Reels de los casos (08/12/2026): se probaron fragmentos de los Reels originales, pero no son cinematográficos y contradicen lo que promete la web. El código de video se eliminó el 28/12/2026. Los recortes (recorte-reel-*.mp4) y los originales siguen en la raíz, sin subir a GitHub.
- Plan para material audiovisual: 1) filmar B-roll nuevo en Matafuegos (proyecto en curso) con cámara y luz natural; 2) pieza propia de portfolio con un negocio de Tandil con oficio (filmar gratis a cambio de mostrarlo); 3) pedir permiso a la agencia para mostrar fragmentos de los Reels con cámara hechos para sus clientes. Cuando haya material nuevo, puede reemplazar al video de Servicios o sumarse a los casos.
- ffmpeg está instalado en esta compu (winget, Gyan.FFmpeg) para preparar videos.
- Video de contenido (08/12/2026): img/video-contenido.mp4 está en el repo pero la landing no lo muestra (las tarjetas de Qué hago no llevan foto ni video). Es img/video-contenido.mp4, un loop de 16 s sin audio con 9 cortes de 1,8 s que alternan larroude.mp4 (cartel, llaves, autos, pared Renault, taller) con tomas solo de escenario de indica-site.mp4 (show en la Fiesta del Queso; sin el backstage de los músicos). Recortado a 4:3 (960×720), 2 MB. Los originales quedan en la raíz, sin subir.
- Simplificación (08/12/2026): cada página cuenta una sola cosa y la historia de Celina vive solo en Sobre mí. Inicio tiene una franja corta "Sobre mí" (foto cuadrada chica + "Miro las redes como socióloga y las filmo como realizadora" + botón "Conocé más sobre mí"). Se sacó "Cómo trabajo" de Sobre mí (repetía los servicios) y "Nombre" del recuadro de Contacto. Evitar repetir contenido entre páginas.
- Textos acortados (08/12/2026): Servicios y Casos quedaron en versión corta (frases breves, cifras de impacto en negrita). La bajada de Servicios ("Diagnóstico, producción y publicidad digital…") no se toca.
- Sin repeticiones entre Inicio y Servicios (08/12/2026): en Inicio, la bajada de servicios y las tarjetas 2 y 3 son ganchos cortos propios (no repiten las listas de servicios.html); el sticker del hero dice "Enfoque sociológico". En "Con qué trabajo" la pauta es solo Meta Ads (se sacó Google Ads). El menú cambia a escritorio en 900px, igual en CSS y JS.


## index.html

```html
<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Celina Colombo | Marketing digital en Tandil</title>
  <meta name="description" content="Celina Colombo, estratega de contenido en Tandil. Contenido audiovisual con estética cinematográfica y campañas en Meta Ads.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Poppins:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <div class="aviso"><p>Estoy sumando proyectos para 2027. <a href="#contacto">Escribime y charlamos</a></p></div>

  <header class="encabezado">
    <div class="contenedor encabezado__fila">
      <a class="marca" href="#inicio">Celina Colombo</a>
      <nav aria-label="Principal">
        <button class="menu__boton" type="button" aria-expanded="false" aria-controls="menu-lista">
          <span class="menu__icono" aria-hidden="true"></span>
          Menú
        </button>
        <ul class="menu__lista" id="menu-lista">
          <li><a class="menu__enlace" href="#servicios">Qué hago</a></li>
          <li><a class="menu__enlace" href="#sobre-mi">Sobre mí</a></li>
          <li><a class="menu__enlace" href="#casos">Casos</a></li>
          <li><a class="menu__enlace menu__enlace--cta" href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="contenido">
    <!-- Hero -->
    <section class="hero cuadriculado" id="inicio">
      <div class="contenedor">
        <span class="etiqueta hero__sticker hero__sticker--1" aria-hidden="true">Enfoque<br>sociológico</span>
        <span class="etiqueta etiqueta--lima hero__sticker hero__sticker--2" aria-hidden="true">Desde Tandil</span>
        <p class="sobretitulo">Estrategia · Producción · Meta Ads</p>
        <h1>
          <span class="hero__sans">contenido</span>
          <span class="hero__serif">con criterio y publicidad digital con números</span>
        </h1>
        <p class="bajada">Soy Celina. No vendo packs de contenido: diseño sistemas de comunicación a medida uniendo el análisis sociológico con la estética cinematográfica, para que tu negocio deje de postear por postear y empiece a posicionarse.</p>
      </div>
    </section>

    <!-- Cinta -->
    <div class="cinta">
      <p class="visually-hidden">Contenido audiovisual, Meta Ads y estética cinematográfica.</p>
      <div class="cinta__pista" aria-hidden="true">
        <span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Estética cinematográfica</span><span>|</span>
        <span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Estética cinematográfica</span><span>|</span>
        <span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Estética cinematográfica</span><span>|</span>
        <span>Contenido audiovisual</span><span>|</span><span>Meta Ads</span><span>|</span><span>Estética cinematográfica</span><span>|</span>
      </div>
    </div>

    <!-- Qué hago -->
    <section class="seccion" id="servicios" aria-labelledby="t-servicios">
      <div class="contenedor">
        <div class="cabecera-seccion cabecera-seccion--centro">
          <h2 id="t-servicios">Ordenamos qué decir, lo filmamos sin poses forzadas y lo llevamos a quien te está buscando.</h2>
          <p class="bajada">Un sistema pensado para proyectos con identidad propia.</p>
        </div>
        <article class="tarjeta tarjeta--lima tarjeta--ancha">
          <div class="tarjeta__cuerpo">
            <h3>Contenido audiovisual y Meta Ads</h3>
            <ol class="embudo pasos">
              <li><div><h4>Entiendo tu negocio</h4><p>Entrevista en profundidad, tiempo en tu espacio y análisis de tus redes, tu competencia y tu público.</p></div></li>
              <li><div><h4>Lo filmo</h4><p>Piezas audiovisuales y creativos diseñados para frenar el scroll, mostrar el valor real de tu marca y convertir visitas en consultas.</p></div></li>
              <li><div><h4>Lo pauto y te muestro los números</h4><p>Campañas en Facebook e Instagram con el objetivo justo, optimización continua y un reporte mensual claro: cuánto invertiste, cuántas consultas o ventas lograste y cuánto costó cada una.</p></div></li>
              <li><div><h4>Programación y publicación mensual opcional</h4><p>Si no tenés equipo interno, dejamos todo el calendario armado y publicado para que no tengas que ocuparte de la parte operativa.</p></div></li>
            </ol>
          </div>
        </article>
      </div>
    </section>

    <!-- Sobre mí -->
    <section class="seccion seccion--borde seccion--superficie" id="sobre-mi" aria-labelledby="t-sobre">
      <div class="contenedor dos-columnas sobre-mi">
        <figure class="fotograma">
          <div class="fotograma__cuadro">
            <img src="img/caso-fotoya.jpg" alt="Celina Colombo trabajando con su cámara en la playa" width="1304" height="869" loading="lazy" style="object-position: 40% 50%;">
          </div>
        </figure>
        <div>
          <p class="sobretitulo">Sobre mí</p>
          <h2 id="t-sobre">De la sociología a la cámara</h2>
          <p>Me formé en Sociología en la Universidad Nacional de Mar del Plata. Cinco años aprendiendo a observar cómo se comporta la gente, qué consume y por qué. Hoy aplico esa mirada para entender a quién le habla cada marca antes de decidir qué publicar.</p>
          <p>Complementé esa base con la carrera de Marketing Digital y Publicidad en CoderHouse y experiencia en producción fotográfica y gráfica, donde aprendí a cuidar la estética hasta el último detalle.</p>
          <p>Actualmente trabajo produciendo contenido y estrategias digitales para marcas comerciales e institucionales. Sumo esa experiencia real en el mercado local a mi formación en Sociología y publicidad.</p>

          <h3 class="sobre-mi__subtitulo">Con qué trabajo</h3>
          <ul class="datos">
            <li><strong>Grabación</strong><span>Sony ZV-E10, iPhone 15, estabilizador y micrófonos inalámbricos</span></li>
            <li><strong>Edición</strong><span>Premiere Pro, CapCut, Lightroom, Photoshop y Canva</span></li>
            <li><strong>Organización</strong><span>Notion, Google Drive y planillas de seguimiento compartidas con vos</span></li>
            <li><strong>Publicidad digital</strong><span>Meta Ads (Facebook e Instagram)</span></li>
            <li><strong>Rubros</strong><span>Indumentaria, marca personal, cuidado personal, gastronomía, turismo, industria y pymes.</span></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Casos -->
    <section class="seccion seccion--borde cuadriculado" id="casos" aria-labelledby="t-casos">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <p class="sobretitulo">Casos reales</p>
          <h2 id="t-casos">Marcas con las que trabajé</h2>
          <p class="bajada">Tres negocios reales: qué necesitaban, cómo lo encaramos y qué resultados dejó el trabajo.</p>
        </div>
        <div class="casos-grilla">
          <article class="caso" id="caso-matafuegos" aria-labelledby="t-caso1">
            <div class="caso__foto">
              <img src="img/matafuegos-tandil.jpg" alt="Placa de Matafuegos Tandil: «¿Salís a la ruta? Que tu seguridad no se quede en el garaje», con un auto y equipaje de vacaciones" width="900" height="1125" loading="lazy">
            </div>
            <div class="caso__cuerpo">
              <p class="caso__etiquetas"><span class="etiqueta">Estrategia + Meta Ads + Posicionamiento B2B</span></p>
              <h3 class="caso__titulo" id="t-caso1">Matafuegos Tandil</h3>
              <p class="caso__bajada">Campaña de reconocimiento y segmentación local para posicionar servicios técnicos y certificación preventiva ante empresas, comercios y consorcios.</p>
              <ul class="caso__bloque caso__bloque--metricas">
                <li><strong>22.719</strong> <span>personas alcanzadas en Tandil y zona</span></li>
                <li><strong>38.490</strong> <span>impresiones totales</span></li>
                <li><strong>$467</strong> <span>CPM promedio optimizado</span></li>
              </ul>
            </div>
          </article>

          <article class="caso" id="caso-el-cerro" aria-labelledby="t-caso2">
            <div class="caso__foto">
              <img src="img/el-cerro-herreria.jpg" alt="Foto de catálogo de Herrería El Cerro: mueble de hierro y madera con cajones, puertas y botellero" width="900" height="1125" loading="lazy">
            </div>
            <div class="caso__cuerpo">
              <p class="caso__etiquetas"><span class="etiqueta">Estrategia de Embudo + Foto de Producto + Meta Ads</span></p>
              <h3 class="caso__titulo" id="t-caso2">Herrería El Cerro</h3>
              <p class="caso__bajada">Transformación de un taller artesanal en una vitrina digital pensada para captar consultas de proyectos a medida.</p>
              <ol class="caso__bloque">
                <li><b aria-hidden="true">01</b> <span>Testeo orgánico en Reels de taller y proceso</span></li>
                <li><b aria-hidden="true">02</b> <span>Foto de catálogo con fondo desenfocado para elevar percepción de valor</span></li>
                <li><b aria-hidden="true">03</b> <span>Embudo en Meta Ads (Alcance en Tandil + Retargeting directo a WhatsApp)</span></li>
              </ol>
            </div>
          </article>

          <article class="caso" id="caso-47street" aria-labelledby="t-caso3" data-carrusel>
            <div class="caso__foto">
              <div class="carrusel__pista" id="placas-47street" tabindex="0" role="group" aria-label="Placas de 47 Street, deslizá para ver las dos">
                <img src="img/47-street-1.jpg" alt="Placa de 47 Street: campera inflable violeta sobre un paisaje serrano con escarcha" width="900" height="1125" loading="lazy">
                <img src="img/47-street-2.jpg" alt="Placa de 47 Street: buzo con capucha y estrellas sobre el mismo paisaje serrano" width="900" height="1125" loading="lazy">
              </div>
              <button class="carrusel__flecha carrusel__flecha--ant" type="button" data-paso="-1" aria-controls="placas-47street" aria-label="Placa anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
              <button class="carrusel__flecha carrusel__flecha--sig" type="button" data-paso="1" aria-controls="placas-47street" aria-label="Placa siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
            </div>
            <div class="caso__cuerpo">
              <p class="caso__etiquetas"><span class="etiqueta">Dirección de Arte + Fotomontaje + Diseño Editorial</span></p>
              <h3 class="caso__titulo" id="t-caso3">47 Street Tandil</h3>
              <p class="caso__bajada">Concepto visual y composición de producto contextualizada en paisaje serrano para lanzamiento de temporada en redes.</p>
              <ul class="caso__bloque caso__bloque--placas" aria-label="Elegir placa">
                <li><button type="button" data-placa="0" aria-controls="placas-47street" aria-current="true"><b aria-hidden="true">01</b> <span>Campera inflable</span></button></li>
                <li><button type="button" data-placa="1" aria-controls="placas-47street"><b aria-hidden="true">02</b> <span>Buzo con capucha</span></button></li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Contacto -->
    <section class="seccion seccion--borde cuadriculado" id="contacto" aria-labelledby="t-contacto">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <p class="sobretitulo">Contacto</p>
          <h2 id="t-contacto">Contame de tu negocio</h2>
          <p class="bajada">Completá el formulario o escribime directo. Respondo de lunes a viernes, en general dentro del día.</p>
        </div>
        <div class="contacto-grilla">

          <form class="formulario" id="form-contacto" novalidate>
            <p class="ayuda">Los campos sin la aclaración «opcional» son obligatorios.</p>
  
            <div class="campo">
              <label for="nombre">Tu nombre</label>
              <input id="nombre" name="nombre" type="text" autocomplete="name" required aria-describedby="nombre-error">
              <p class="campo__error" id="nombre-error" aria-live="polite"></p>
            </div>
  
            <div class="campo">
              <label for="marca">Nombre del negocio o cuenta de Instagram</label>
              <input id="marca" name="marca" type="text" autocomplete="organization" placeholder="@tunegocio" required aria-describedby="marca-ayuda marca-error">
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
                  <label class="opcion"><input type="checkbox" name="servicios" value="Contenido audiovisual"><span>Contenido audiovisual</span></label>
                <label class="opcion"><input type="checkbox" name="servicios" value="Publicidad en Meta Ads"><span>Publicidad en Meta Ads</span></label>
                <label class="opcion"><input type="checkbox" name="servicios" value="Programación y publicación"><span>Programación y publicación</span></label>
              </div>
            </fieldset>
  
            <div class="campo">
              <label for="presupuesto">¿Qué tipo de servicio buscás? <span class="opcional">(opcional)</span></label>
              <select id="presupuesto" name="presupuesto">
                <option>Prefiero charlarlo primero</option>
                <option>Solo producción puntual</option>
                <option>Inversión inicial / negocio chico</option>
                <option>Plan integral mensual</option>
              </select>
            </div>
  
            <div class="campo">
              <label for="mensaje">Contame sobre tu proyecto</label>
              <textarea id="mensaje" name="mensaje" rows="6" required aria-describedby="mensaje-ayuda mensaje-error"></textarea>
              <p class="ayuda" id="mensaje-ayuda">Qué hace tu negocio, dónde está hoy en redes y qué te gustaría lograr.</p>
              <p class="campo__error" id="mensaje-error" aria-live="polite"></p>
            </div>
  
            <div>
              <button class="boton boton--primario" type="submit">Enviar mensaje</button>
            </div>
            <p class="ayuda">Al enviar se abre WhatsApp con tu mensaje armado, listo para mandar.</p>
            <p class="formulario__estado" id="form-estado" role="status" aria-live="polite"></p>
          </form>

          <aside class="contacto-datos" aria-labelledby="t-datos">
            <h3 id="t-datos">Datos de contacto</h3>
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
      </div>
    </section>
  </main>

  <footer class="pie">
    <div class="contenedor">
      <div class="pie__grilla">
        <div>
          <a class="marca" href="#inicio">Celina Colombo</a>
          <p>Estrategia digital, contenido audiovisual y Meta Ads para negocios y marcas de Tandil y la región.</p>
        </div>
        <nav aria-label="Secciones">
          <h2>Secciones</h2>
          <ul>
            <li><a href="#servicios">Qué hago</a></li>
            <li><a href="#sobre-mi">Sobre mí</a></li>
            <li><a href="#casos">Casos</a></li>
            <li><a href="#contacto">Contacto</a></li>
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
    // Formulario de contacto: arma el mensaje y abre WhatsApp en una pestaña nueva.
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
          return v.trim() ? "" : "Contame el nombre de tu negocio o tu cuenta de Instagram.";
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
          "Negocio / Instagram: " + dato("marca")
        ];
        if (dato("rubro")) lineas.push("Rubro: " + dato("rubro"));
        lineas.push("Qué necesito: " + (servicios.length ? servicios.join(", ") : "Todavía no sé"));
        lineas.push("Servicio que busco: " + dato("presupuesto"));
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
.fotograma__cuadro img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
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
/* Servicio único: una sola tarjeta ancha */
.tarjeta--ancha { max-width: 52rem; margin-inline: auto; }
.tarjeta--ancha .tarjeta__cuerpo { gap: var(--e-2); padding: var(--e-5) var(--e-4); }
.tarjeta--ancha .tarjeta__cuerpo h3 { font-size: var(--t-xl); }
.tarjeta--ancha .tarjeta__cuerpo p { flex: none; font-size: var(--t-base); max-width: 44rem; }


/* ---------- Dos columnas ---------- */
.dos-columnas { display: grid; gap: var(--e-4); align-items: center; }
@media (min-width: 900px) { .dos-columnas { grid-template-columns: 1fr 1fr; gap: var(--e-6); } }
.dos-columnas .fotograma__cuadro { aspect-ratio: 4 / 5; }

/* Landing de una sola página: secciones con ancla y bloque Sobre mí */
section[id], .caso { scroll-margin-top: 6.5rem; }
.sobre-mi { align-items: start; }
.sobre-mi .fotograma__cuadro { aspect-ratio: 4 / 3; }
@media (min-width: 900px) { .sobre-mi .fotograma { position: sticky; top: 7rem; } }
.sobre-mi__subtitulo { font-size: var(--t-xl); margin: var(--e-5) 0 var(--e-2); }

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
.embudo h3, .embudo h4 { font-family: var(--f-sans); font-size: var(--t-lg); font-weight: 600; margin-bottom: 0.15rem; }
.embudo p { margin: 0; color: var(--texto-2); }
/* Pasos del servicio dentro de la caja lima */
.pasos { width: 100%; max-width: 44rem; margin-top: var(--e-1); text-align: left; }
.pasos li { align-items: start; border-color: var(--linea); }
.pasos h4 { margin: 0.4rem 0 0.25rem; }

/* ---------- Casos ---------- */
/* Celular: apiladas. Tablet: foto al costado. Escritorio: tres columnas con las filas alineadas. */
.casos-grilla { display: grid; gap: var(--e-3); }
.caso {
  display: grid; min-width: 0;
  background: var(--superficie);
  border: 1.5px solid var(--linea);
  border-radius: var(--radio);
  overflow: hidden;
}
.caso__foto {
  position: relative; min-width: 0;
  aspect-ratio: 4 / 5; overflow: hidden;
  background: var(--salvia);
  border-bottom: 1.5px solid var(--linea);
}
.caso__foto img { display: block; width: 100%; height: 100%; object-fit: cover; }
.caso__cuerpo { display: grid; gap: var(--e-2); align-content: start; min-width: 0; padding: var(--e-3); }
.caso__etiquetas { margin: 0; }
.caso__titulo { font-size: 1.75rem; margin: 0; }
.caso__bajada { margin: 0; color: var(--texto-2); font-size: 0.95rem; }

/* Bloque de datos: mono, borde fino y acento lima */
.caso__bloque {
  list-style: none; margin: var(--e-1) 0 0; padding: 0;
  display: grid;
  border: 1.5px solid var(--linea); border-radius: var(--radio-chico);
  overflow: hidden;
  font-family: var(--f-mono); font-size: 0.8125rem; line-height: 1.45;
}
.caso__bloque li { display: grid; min-width: 0; }
.caso__bloque li + li { border-top: 1px solid var(--linea); }
.caso__bloque span { overflow-wrap: break-word; min-width: 0; }
.caso__bloque b {
  display: grid; place-items: center;
  background: var(--lima); border-right: 1px solid var(--linea);
}
.caso__bloque:not(.caso__bloque--metricas):not(.caso__bloque--placas) li,
.caso__bloque--placas button { grid-template-columns: 2.75rem 1fr; }
.caso__bloque li > span, .caso__bloque button > span { align-self: center; padding: 0.7rem 0.8rem; }

.caso__bloque--metricas { background: var(--lima); }
.caso__bloque--metricas li { align-content: center; padding: 0.7rem 0.9rem; }
.caso__bloque--metricas li > span { padding: 0; }
.caso__bloque--metricas strong { font-size: 1.6rem; line-height: 1.15; letter-spacing: -0.03em; }

.caso__bloque--placas button {
  display: grid; width: 100%; min-height: 44px; padding: 0;
  font: inherit; color: inherit; text-align: left;
  background: transparent; border: 0; cursor: pointer;
}
.caso__bloque--placas b { background: var(--superficie); }
.caso__bloque--placas button:hover { background: var(--lima-claro); }
.caso__bloque--placas [aria-current] { background: var(--lima-claro); }
.caso__bloque--placas [aria-current] b { background: var(--lima); }
.caso__bloque--placas button:focus-visible { outline-offset: -4px; }

/* Mini-carrusel: se desliza con el dedo; las flechas y las placas lo mueven con js/main.js */
.carrusel__pista {
  display: flex; height: 100%;
  overflow-x: auto; overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory; scrollbar-width: none;
}
.carrusel__pista::-webkit-scrollbar { display: none; }
.carrusel__pista:focus-visible { outline-offset: -5px; }
.carrusel__pista img { flex: 0 0 100%; scroll-snap-align: start; scroll-snap-stop: always; }
.carrusel__flecha {
  position: absolute; top: 50%; transform: translateY(-50%);
  display: grid; place-items: center;
  width: 44px; height: 44px; padding: 0;
  background: var(--papel); color: var(--texto);
  border: 1.5px solid var(--linea); border-radius: 50%;
  cursor: pointer; transition: background-color 0.2s ease, opacity 0.2s ease;
}
.carrusel__flecha--ant { left: 0.75rem; }
.carrusel__flecha--sig { right: 0.75rem; }
.carrusel__flecha:hover { background: var(--lima); }
.carrusel__flecha:disabled { opacity: 0; pointer-events: none; }
.carrusel__flecha svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

@media (min-width: 640px) and (max-width: 999px) {
  .caso { grid-template-columns: 1fr 1fr; }
  .caso__foto { width: 100%; min-height: 100%; border-bottom: 0; border-right: 1.5px solid var(--linea); }
}
@media (min-width: 1000px) {
  .casos-grilla { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: auto auto auto auto 1fr; row-gap: 0; }
  .caso { grid-row: span 5; grid-template-rows: subgrid; }
  .caso__cuerpo { grid-row: span 4; grid-template-rows: subgrid; row-gap: var(--e-2); align-content: stretch; }
}

/* Si una foto todavía no está cargada en img/, se oculta y queda el fondo cuadriculado */
.fotograma__cuadro img.sin-foto { display: none; }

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
.contacto-datos h2, .contacto-datos h3 { font-size: var(--t-2xl); color: #fff; }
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
// Menú mobile, año del footer y fotos pendientes y carrusel de casos.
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

    // Al tocar una sección del menú en el celular, se cierra el menú.
    lista.addEventListener("click", function (e) {
      if (e.target.closest("a") && !escritorio.matches) cerrarMenu();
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

  // ---------- Mini-carrusel de casos ----------
  Array.prototype.forEach.call(document.querySelectorAll("[data-carrusel]"), function (caso) {
    var pista = caso.querySelector(".carrusel__pista");
    var flechas = caso.querySelectorAll("[data-paso]");
    var placas = caso.querySelectorAll("[data-placa]");
    var ultima = pista.children.length - 1;
    var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
    var indice = 0;
    var espera;

    // Actualiza flechas e indicadores.
    function marcar(n) {
      indice = n;
      Array.prototype.forEach.call(placas, function (b) {
        if (Number(b.dataset.placa) === n) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      Array.prototype.forEach.call(flechas, function (b) {
        var destino = n + Number(b.dataset.paso);
        b.disabled = destino < 0 || destino > ultima;
      });
    }

    function irA(n) {
      n = Math.max(0, Math.min(ultima, n));
      marcar(n);
      pista.scrollTo({ left: pista.children[n].offsetLeft, behavior: sinMovimiento.matches ? "auto" : "smooth" });
    }

    Array.prototype.forEach.call(flechas, function (b) {
      b.addEventListener("click", function () { irA(indice + Number(b.dataset.paso)); });
    });
    Array.prototype.forEach.call(placas, function (b) {
      b.addEventListener("click", function () { irA(Number(b.dataset.placa)); });
    });
    // Al deslizar con el dedo: recién cuando el movimiento termina, para no interrumpirlo.
    pista.addEventListener("scroll", function () {
      clearTimeout(espera);
      espera = setTimeout(function () {
        var n = Math.round(pista.scrollLeft / pista.clientWidth) || 0;
        if (n !== indice) marcar(n);
      }, 120);
    }, { passive: true });
    marcar(0);
  });

  // El formulario de contacto (WhatsApp) está en un script al final de index.html.
})();

```
