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
