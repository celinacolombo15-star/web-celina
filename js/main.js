// Menú mobile, año del footer y fotos pendientes.
(function () {
  "use strict";

  // ---------- Menú ----------
  var boton = document.querySelector(".menu__boton");
  var lista = document.getElementById("menu-lista");
  var escritorio = window.matchMedia("(min-width: 860px)");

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

  // El formulario de contacto (WhatsApp) está en un script dentro de contacto.html.
})();
