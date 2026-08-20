/* =============================================================
   VLAB · assets/js/main.js
   -------------------------------------------------------------
   Todo el comportamiento del sitio. Patrón IIFE, sin imports.
   Cada init va envuelto en safe(): si uno falla, el resto sigue.
   ============================================================= */

(function () {
  "use strict";

  var D = window.__VLAB__ || {};

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // Sólo se usa para gatear parallax y splash. NUNCA para reveals ni slider:
  // Windows trae reduced-motion activado por defecto en muchas configuraciones
  // y dejaría la web muerta.
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "]", e); }
  }

  var money = function (n) {
    if (n == null) return null;
    try {
      return new Intl.NumberFormat("es-AR", {
        style: "currency", currency: "ARS", maximumFractionDigits: 0
      }).format(n);
    } catch (e) { return "$" + String(n); }
  };

  /* =============================================================
     1 · SPLASH DE CALIBRACIÓN
     Una hairline ámbar barre de 0 a 100 % mientras un contador
     mono cuenta 000 → 100. Doble red: CSS a 4,5 s + JS.
     ============================================================= */
  function initSplash() {
    var splash = $("[data-splash]");
    if (!splash) return;

    var num = $("[data-splash-num]", splash);
    var salir = function () {
      if (splash.classList.contains("is-out")) return;
      splash.classList.add("is-out");
      document.documentElement.classList.add("splash-done");
    };

    if (reduced) {
      // Sin barrido: se va casi de inmediato.
      setTimeout(salir, 220);
      return;
    }

    var t0 = null, DUR = 1200;
    function tick(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / DUR);
      if (num) {
        var v = Math.round(p * 100);
        num.textContent = (v < 10 ? "00" : v < 100 ? "0" : "") + v;
      }
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(salir, 180);
    }
    requestAnimationFrame(tick);

    // Redes de seguridad
    setTimeout(salir, 1600);
    setTimeout(salir, 4000);
    window.addEventListener("load", function () { setTimeout(salir, 200); });
  }

  /* =============================================================
     2 · NAVEGACIÓN
     ============================================================= */
  function initNav() {
    var nav = $("[data-nav]");
    var barra = $("[data-barra]");
    var UMBRAL = 400;

    var onScroll = function () {
      var y = window.pageYOffset;
      if (nav) nav.classList.toggle("is-compacta", y > 40);
      if (barra) barra.classList.toggle("is-visible", y > UMBRAL);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Anclas con scroll nativo (sin Lenis: es frágil en Windows)
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#" || id.indexOf("#protocolo=") === 0 || id.indexOf("#paso=") === 0) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.pageYOffset - 78,
        behavior: reduced ? "auto" : "smooth"
      });
      if (el.hasAttribute("tabindex") || /^(A|BUTTON|INPUT)$/.test(el.tagName)) {
        try { el.focus({ preventScroll: true }); } catch (_) {}
      }
    });

    // Menú móvil
    var toggle = $("[data-menu-toggle]");
    var menu = $("[data-menu]");
    if (toggle && menu) {
      var cerrar = function () {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.documentElement.classList.remove("menu-abierto");
      };
      toggle.addEventListener("click", function () {
        var abierto = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
        document.documentElement.classList.toggle("menu-abierto", abierto);
      });
      menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) cerrar();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("is-open")) {
          cerrar();
          toggle.focus();
        }
      });
    }
  }

  /* =============================================================
     3 · REVEALS + ANOTACIONES
     threshold 0.01 y red de rescate a los 6 s.
     ============================================================= */
  function initReveals() {
    var els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-revelado"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var d = parseFloat(el.getAttribute("data-reveal-delay") || "0");
        if (d) el.style.transitionDelay = d + "s";
        el.classList.add("is-revelado");
        io.unobserve(el);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -2% 0px" });

    els.forEach(function (el) { io.observe(el); });

    // Red de rescate obligatoria
    setTimeout(function () {
      $$("[data-reveal]:not(.is-revelado)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.5) {
          el.classList.add("is-revelado");
        }
      });
    }, 6000);
  }

  /* =============================================================
     4 · SPLIT TEXT EN EL H1 (por palabras)
     Preserva <br> y <em>. Sin GSAP hace fade simple por CSS.
     ============================================================= */
  function splitWords(el) {
    el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " "));
    var wrap = function (text) {
      return text.split(/(\s+)/).map(function (w) {
        return /^\s*$/.test(w) ? w
          : '<span class="sw" aria-hidden="true">' + esc(w) + "</span>";
      }).join("");
    };
    var html = Array.prototype.slice.call(el.childNodes).map(function (node) {
      if (node.nodeType === 3) return wrap(node.textContent);
      if (node.nodeName === "BR") return "<br>";
      if (node.nodeType === 1) {
        var tag = node.tagName.toLowerCase();
        var cls = node.className ? ' class="' + esc(node.className) + '"' : "";
        return "<" + tag + cls + ">" + wrap(node.textContent) + "</" + tag + ">";
      }
      return "";
    }).join("");
    el.innerHTML = html;
    return $$(".sw", el);
  }

  function initSplitText() {
    $$("[data-split]").forEach(function (el) {
      el.classList.remove("reveal");
      var partes = splitWords(el);
      if (!partes.length) return;

      if (window.gsap) {
        gsap.set(partes, { y: 14, opacity: 0 });
        gsap.to(partes, {
          y: 0, opacity: 1,
          duration: 0.85,
          stagger: 0.05,
          ease: "expo.out",
          delay: el.hasAttribute("data-split-hero") ? 0.25 : 0
        });
      } else {
        partes.forEach(function (p, i) {
          p.style.transitionDelay = (i * 0.05) + "s";
          p.classList.add("sw--in");
        });
      }
    });
  }

  /* =============================================================
     5 · PARALLAX SUAVE (máx. 12 % de desplazamiento)
     Único efecto gateado por reduced-motion.
     ============================================================= */
  function initParallax() {
    if (reduced) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    if (matchMedia("(max-width: 719px)").matches) return;

    $$("[data-parallax]").forEach(function (el) {
      var amt = parseFloat(el.getAttribute("data-parallax")) || 12;
      gsap.fromTo(el,
        { yPercent: -amt / 2 },
        {
          yPercent: amt / 2,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("[data-parallax-zona]") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6
          }
        });
    });
  }

  /* =============================================================
     6 · SLIDER ANTES / DESPUÉS
     Mouse, touch y teclado. Es la interacción protagonista.
     ============================================================= */
  function initAntesDespues() {
    $$("[data-ba]").forEach(function (ba) {
      if (ba.dataset.baBound) return;
      ba.dataset.baBound = "1";

      var media = $(".ba-media", ba);
      var handle = $(".ba-handle", ba);
      if (!media || !handle) return;

      var pos = parseFloat(ba.getAttribute("data-ba-inicial")) || 50;
      var arrastrando = false;

      function aplicar(p) {
        pos = Math.max(0, Math.min(100, p));
        media.style.setProperty("--pos", pos + "%");
        handle.setAttribute("aria-valuenow", Math.round(pos));
        handle.setAttribute("aria-valuetext", Math.round(pos) + "% del antes visible");
      }

      function desdeEvento(e) {
        var r = media.getBoundingClientRect();
        var x = (e.clientX != null ? e.clientX
              : (e.touches && e.touches[0] ? e.touches[0].clientX : r.left));
        aplicar(((x - r.left) / r.width) * 100);
      }

      // Pointer events cubren mouse, touch y lápiz de una sola vez
      media.addEventListener("pointerdown", function (e) {
        arrastrando = true;
        media.classList.add("is-arrastrando");
        try { media.setPointerCapture(e.pointerId); } catch (_) {}
        desdeEvento(e);
        e.preventDefault();
      });
      media.addEventListener("pointermove", function (e) {
        if (!arrastrando) return;
        desdeEvento(e);
        e.preventDefault();
      });
      var soltar = function (e) {
        if (!arrastrando) return;
        arrastrando = false;
        media.classList.remove("is-arrastrando");
        try { media.releasePointerCapture(e.pointerId); } catch (_) {}
      };
      media.addEventListener("pointerup", soltar);
      media.addEventListener("pointercancel", soltar);
      media.addEventListener("lostpointercapture", soltar);

      // Fallback para navegadores sin PointerEvent
      if (!("PointerEvent" in window)) {
        media.addEventListener("touchstart", function (e) { desdeEvento(e); }, { passive: true });
        media.addEventListener("touchmove", function (e) { desdeEvento(e); }, { passive: true });
        media.addEventListener("mousedown", function (e) { arrastrando = true; desdeEvento(e); });
        window.addEventListener("mousemove", function (e) { if (arrastrando) desdeEvento(e); });
        window.addEventListener("mouseup", function () { arrastrando = false; });
      }

      // Teclado
      handle.addEventListener("keydown", function (e) {
        var paso = e.shiftKey ? 10 : 2;
        var manejado = true;
        switch (e.key) {
          case "ArrowLeft":  case "ArrowDown":  aplicar(pos - paso); break;
          case "ArrowRight": case "ArrowUp":    aplicar(pos + paso); break;
          case "PageDown":   aplicar(pos - 10); break;
          case "PageUp":     aplicar(pos + 10); break;
          case "Home":       aplicar(0);   break;
          case "End":        aplicar(100); break;
          default: manejado = false;
        }
        if (manejado) e.preventDefault();
      });

      aplicar(pos);
    });
  }

  /* =============================================================
     7 · PRECIOS, PROMO Y FECHA — todo sale de data.js
     El HTML trae los valores hardcodeados como respaldo sin JS;
     esto los sobrescribe con lo que hoy dice data.js.
     ============================================================= */
  function initPrecios() {
    if (!D.PRECIOS) return;

    $$("[data-precio]").forEach(function (el) {
      var v = D.PRECIOS[el.getAttribute("data-precio")];
      if (v != null) el.textContent = money(v);
    });

    $$("[data-actualizado]").forEach(function (el) {
      el.textContent = D.ACTUALIZADO;
    });

    $$("[data-pagos]").forEach(function (el) {
      el.textContent = D.PAGOS;
    });
  }

  function initPromo() {
    var caja = $("[data-promo]");
    if (!caja) return;
    var P = D.PROMO;

    if (!P || !P.activa) {
      caja.remove();               // promo apagada: el bloque no existe
      var enlace = $('[href="#promo"]');
      if (enlace) enlace.remove();
      return;
    }

    var items = (P.items || []).map(function (it) {
      var v = D.PRECIOS[it.precio];
      return '<li><span class="promo-item-n">' + esc(it.nombre) + '</span>' +
             '<span class="promo-item-p">' + esc(money(v) || "") + '</span></li>';
    }).join("");

    caja.innerHTML =
      '<p class="anota promo-etiqueta">' + esc(P.etiqueta) + ' · ' + esc(P.vigencia) + '</p>' +
      '<h3 class="promo-titulo">' + esc(P.titulo) + '</h3>' +
      '<p class="promo-detalle">' + esc(P.detalle) + '</p>' +
      '<ul class="promo-items">' + items + '</ul>' +
      '<a class="btn btn--primario" data-wa="Hola VLAB. Entré desde la web y quiero consultar por los packs 3x2. ¿Podemos coordinar una evaluación?" href="' +
        'https://wa.me/' + esc(D.CONTACTO.whatsapp) + '" target="_blank" rel="noopener">Consultar el pack</a>';

    if (P.vigencia_verificar) caja.setAttribute("data-verify", "true");
  }

  /* =============================================================
     8 · SELECTOR DE SEDE
     ============================================================= */
  function initSedes() {
    var botones = $$("[data-sede]");
    if (!botones.length) return;
    botones.forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-sede");
        botones.forEach(function (x) {
          x.setAttribute("aria-selected", x === b ? "true" : "false");
        });
        $$("[data-sede-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-sede-panel") !== id;
        });
      });
    });
  }

  /* =============================================================
     9 · AÑO EN EL PIE
     ============================================================= */
  function initAnio() {
    $$("[data-anio]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* =============================================================
     BOOT
     ============================================================= */
  function boot() {
    safe(initSplash, "initSplash");
    safe(initNav, "initNav");
    safe(initPrecios, "initPrecios");
    safe(initPromo, "initPromo");
    safe(initSedes, "initSedes");
    safe(initAnio, "initAnio");
    safe(initReveals, "initReveals");
    safe(initAntesDespues, "initAntesDespues");

    if (window.__VLAB_MOD__) {
      safe(window.__VLAB_MOD__.init, "moduloProtocolo");
      safe(window.__VLAB_MOD__.initWhatsApp, "whatsappGenerico");
    }

    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
      safe(initParallax, "initParallax");
    }
    safe(initSplitText, "initSplitText");

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
