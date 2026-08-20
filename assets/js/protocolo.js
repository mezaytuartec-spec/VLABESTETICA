/* =============================================================
   VLAB · assets/js/protocolo.js
   -------------------------------------------------------------
   El módulo de diagnóstico. Tres pasos, una sola pantalla,
   sin backend, sin pedir datos personales.
   Termina en un WhatsApp ya escrito.
   ============================================================= */

(function () {
  "use strict";

  var D = window.__VLAB__;
  if (!D) return;

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var MAX_PREOCUPACIONES = 2;
  var TOLERANCIA = { ninguno: 0, "par-dias": 1, semana: 2 };

  var money = function (n) {
    if (n == null) return null;
    try {
      return new Intl.NumberFormat("es-AR", {
        style: "currency", currency: "ARS", maximumFractionDigits: 0
      }).format(n);
    } catch (e) {
      return "$" + String(n);
    }
  };

  var precioDe = function (clave) {
    if (!clave) return null;
    return money(D.PRECIOS[clave]);
  };

  var labelDe = function (id) {
    for (var i = 0; i < D.PREOCUPACIONES.length; i++) {
      if (D.PREOCUPACIONES[i].id === id) return D.PREOCUPACIONES[i].label;
    }
    return id;
  };

  var protocoloPorId = function (id) {
    if (id === D.FALLBACK.id) return D.FALLBACK;
    for (var i = 0; i < D.PROTOCOLOS.length; i++) {
      if (D.PROTOCOLOS[i].id === id) return D.PROTOCOLOS[i];
    }
    return null;
  };

  /* -----------------------------------------------------------
     Estado
     ----------------------------------------------------------- */
  var estado = {
    paso: 1,
    preocupaciones: [],
    downtime: null,
    proceso: null,
    resultado: null
  };

  var root, pasos, salida, avisoMax;

  /* -----------------------------------------------------------
     Matching — intersección de tags, ordenado por coincidencias
     ----------------------------------------------------------- */
  function puntuar(p) {
    var coincidencias = 0;
    for (var i = 0; i < estado.preocupaciones.length; i++) {
      if (p.tags.indexOf(estado.preocupaciones[i]) !== -1) coincidencias++;
    }
    if (coincidencias === 0) return { score: -1, coincidencias: 0 };

    var score = coincidencias * 100;

    // Tolerancia al downtime. No excluye: penaliza.
    if (estado.downtime && TOLERANCIA[estado.downtime] != null) {
      score += (p.downtime_nivel <= TOLERANCIA[estado.downtime]) ? 12 : -24;
    }
    // Disposición a un proceso de varias sesiones.
    if (estado.proceso) {
      if (p.proceso === "ambos" || p.proceso === estado.proceso) score += 10;
      else score -= 8;
    }
    return { score: score, coincidencias: coincidencias };
  }

  function resolver() {
    if (!estado.preocupaciones.length) return null;

    var rank = D.PROTOCOLOS.map(function (p) {
      var r = puntuar(p);
      return { p: p, score: r.score, coincidencias: r.coincidencias };
    }).filter(function (x) { return x.score > 0; });

    rank.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return b.coincidencias - a.coincidencias;
    });

    if (!rank.length) {
      return { protocolo: D.FALLBACK, cubre: [], sinCubrir: estado.preocupaciones.slice(), parcial: true };
    }

    var mejor = rank[0];
    var cubre = estado.preocupaciones.filter(function (t) {
      return mejor.p.tags.indexOf(t) !== -1;
    });
    var sinCubrir = estado.preocupaciones.filter(function (t) {
      return mejor.p.tags.indexOf(t) === -1;
    });

    // Si queda algo sin cubrir, buscamos un segundo protocolo que lo tome.
    var complemento = null;
    if (sinCubrir.length) {
      for (var i = 1; i < rank.length; i++) {
        var tomaAlgo = sinCubrir.some(function (t) {
          return rank[i].p.tags.indexOf(t) !== -1;
        });
        if (tomaAlgo) { complemento = rank[i].p; break; }
      }
    }

    return {
      protocolo: mejor.p,
      complemento: complemento,
      cubre: cubre,
      sinCubrir: sinCubrir,
      parcial: sinCubrir.length > 0
    };
  }

  /* -----------------------------------------------------------
     WhatsApp pre-escrito — esto es la conversión real
     ----------------------------------------------------------- */
  function armarWhatsApp(nombreProtocolo, preocupaciones) {
    // Coma, no "y": varias etiquetas ya llevan "y" adentro
    // ("textura y poros") y quedarían dos seguidas.
    var lista = (preocupaciones && preocupaciones.length)
      ? preocupaciones.map(labelDe).join(", ")
      : "una evaluación";

    var texto =
      "Hola VLAB. Entré desde la web. " +
      "Me interesa el protocolo " + nombreProtocolo +
      " para " + lista + ". " +
      "¿Podemos coordinar una evaluación?";

    return "https://wa.me/" + D.CONTACTO.whatsapp + "?text=" + encodeURIComponent(texto);
  }

  /* -----------------------------------------------------------
     Render del resultado
     ----------------------------------------------------------- */
  function fichaHTML(p, opts) {
    opts = opts || {};
    var desde = precioDe(p.desde);
    var wa = armarWhatsApp(p.nombre, estado.preocupaciones);

    var tecs = p.tecnologias.map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join("");

    var noResuelve = p.no_resuelve.map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join("");

    var precioBloque = desde
      ? '<span class="ficha-precio">' + esc(desde) + '</span>' +
        (p.desde_nota ? '<span class="ficha-precio-nota">' + esc(p.desde_nota) + '</span>' : "")
      : '<span class="ficha-precio ficha-precio--abierto">Se define en la evaluación</span>' +
        (p.desde_nota ? '<span class="ficha-precio-nota">' + esc(p.desde_nota) + '</span>' : "");

    return '' +
      '<article class="ficha' + (opts.secundaria ? ' ficha--secundaria' : '') + '">' +
        '<p class="anota ficha-kicker">' + (opts.kicker || "PROTOCOLO SUGERIDO") + '</p>' +
        '<h3 class="ficha-nombre">' + esc(p.nombre) + '</h3>' +
        '<ul class="ficha-tecs">' + tecs + '</ul>' +
        '<p class="ficha-porque">' + esc(p.porque) + '</p>' +
        '<dl class="ficha-datos">' +
          '<div><dt class="anota">Sesiones</dt><dd>' + esc(p.sesiones) + '</dd></div>' +
          '<div><dt class="anota">Cuándo se ve</dt><dd>' + esc(p.cuando_se_ve) + '</dd></div>' +
          '<div><dt class="anota">Downtime</dt><dd>' + esc(p.downtime) + '</dd></div>' +
          '<div><dt class="anota">Desde</dt><dd>' + precioBloque + '</dd></div>' +
        '</dl>' +
        '<div class="ficha-no">' +
          '<p class="anota">QUÉ NO RESUELVE ESTE PROTOCOLO</p>' +
          '<ul>' + noResuelve + '</ul>' +
        '</div>' +
        (p.medico
          ? '<p class="legal">Procedimientos realizados por profesional médico matriculado.</p>'
          : '') +
        '<div class="ficha-cta">' +
          '<a class="btn btn--primario" href="' + wa + '" target="_blank" rel="noopener">' +
            'Consultar este protocolo por WhatsApp</a>' +
          '<a class="btn btn--fantasma" href="' + esc(D.CONTACTO.agenda) + '" target="_blank" rel="noopener">' +
            'Ver disponibilidad <span aria-hidden="true">&rarr;</span></a>' +
        '</div>' +
      '</article>';
  }

  function renderResultado() {
    if (!salida) return;
    var r = estado.resultado;
    if (!r) { salida.innerHTML = ""; return; }

    var html = "";

    if (r.parcial && r.protocolo !== D.FALLBACK) {
      html += '<p class="mod-nota">' +
        'Con lo que marcaste, esto es lo más cercano. ' +
        (r.sinCubrir.length
          ? 'Lo de <strong>' + esc(r.sinCubrir.map(labelDe).join(", ")) + '</strong> se trabaja aparte, ' +
            'y conviene definirlo mirando la piel.'
          : '') +
        '</p>';
    }

    html += fichaHTML(r.protocolo, {});

    if (r.complemento) {
      html += fichaHTML(r.complemento, {
        secundaria: true,
        kicker: "SE COMBINA CON"
      });
    }

    if (r.parcial) {
      html += fichaHTML(D.FALLBACK, {
        secundaria: true,
        kicker: "EMPEZÁ POR ACÁ"
      });
    }

    salida.innerHTML = html;
  }

  /* -----------------------------------------------------------
     Navegación entre pasos
     ----------------------------------------------------------- */
  function irA(paso, opts) {
    opts = opts || {};
    estado.paso = paso;

    pasos.forEach(function (el) {
      var n = parseInt(el.getAttribute("data-paso"), 10);
      var activo = n === paso;
      el.classList.toggle("is-active", activo);
      el.hidden = !activo;
    });

    $$("[data-indice] li", root).forEach(function (li, i) {
      li.classList.toggle("is-active", i === paso - 1);
      li.classList.toggle("is-hecho", i < paso - 1);
    });

    if (paso === 3) renderResultado();

    if (!opts.silencioso) {
      var hash = paso === 3 && estado.resultado
        ? "#protocolo=" + estado.resultado.protocolo.id
        : "#paso=" + paso;
      try {
        history.pushState({ vlabPaso: paso, id: estado.resultado ? estado.resultado.protocolo.id : null },
                          "", hash);
      } catch (e) { /* file:// no permite pushState */ }
    }

    if (!opts.sinScroll) {
      var caja = root.getBoundingClientRect();
      if (caja.top < 0 || caja.top > window.innerHeight * 0.5) {
        window.scrollTo({
          top: window.pageYOffset + caja.top - 90,
          behavior: "smooth"
        });
      }
    }

    var foco = $(".mod-paso.is-active [data-foco]", root) || $(".mod-paso.is-active h3", root);
    if (foco && opts.foco !== false) {
      try { foco.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function calcular() {
    estado.resultado = resolver();
    irA(3);
  }

  /* -----------------------------------------------------------
     Enlaces de entrada directa (desde las cards de familia)
     ----------------------------------------------------------- */
  function abrirProtocolo(id, tagsSugeridos) {
    var p = protocoloPorId(id);
    if (!p) return false;
    estado.preocupaciones = (tagsSugeridos && tagsSugeridos.length)
      ? tagsSugeridos.slice(0, MAX_PREOCUPACIONES)
      : p.tags.slice(0, MAX_PREOCUPACIONES);
    sincronizarChecks();
    estado.resultado = {
      protocolo: p, complemento: null,
      cubre: estado.preocupaciones, sinCubrir: [], parcial: false
    };
    return true;
  }

  function sincronizarChecks() {
    $$('input[name="preocupacion"]', root).forEach(function (input) {
      input.checked = estado.preocupaciones.indexOf(input.value) !== -1;
      input.closest(".pill").classList.toggle("is-on", input.checked);
    });
    actualizarBotonPaso1();
  }

  function actualizarBotonPaso1() {
    var btn = $("[data-ir='2']", root);
    if (btn) btn.disabled = estado.preocupaciones.length === 0;
    if (avisoMax) {
      avisoMax.hidden = estado.preocupaciones.length < MAX_PREOCUPACIONES;
    }
    $$('input[name="preocupacion"]', root).forEach(function (input) {
      var lleno = estado.preocupaciones.length >= MAX_PREOCUPACIONES;
      var apagado = lleno && !input.checked;
      input.disabled = apagado;
      input.closest(".pill").classList.toggle("is-off", apagado);
    });
  }

  /* -----------------------------------------------------------
     Bind
     ----------------------------------------------------------- */
  function initModuloProtocolo() {
    root = $("[data-modulo]");
    if (!root) return;

    pasos = $$(".mod-paso", root);
    salida = $("[data-resultado]", root);
    avisoMax = $("[data-aviso-max]", root);

    // Paso 1 — preocupaciones (checkboxes, máx. 2)
    $$('input[name="preocupacion"]', root).forEach(function (input) {
      input.addEventListener("change", function () {
        var v = input.value;
        var i = estado.preocupaciones.indexOf(v);
        if (input.checked && i === -1) {
          if (estado.preocupaciones.length >= MAX_PREOCUPACIONES) {
            input.checked = false;
            return;
          }
          estado.preocupaciones.push(v);
        } else if (!input.checked && i !== -1) {
          estado.preocupaciones.splice(i, 1);
        }
        input.closest(".pill").classList.toggle("is-on", input.checked);
        actualizarBotonPaso1();
      });
    });

    // Paso 2 — filtros
    $$('input[name="downtime"]', root).forEach(function (input) {
      input.addEventListener("change", function () {
        estado.downtime = input.value;
        marcarRadios(root, "downtime");
        listoParaCalcular();
      });
    });
    $$('input[name="proceso"]', root).forEach(function (input) {
      input.addEventListener("change", function () {
        estado.proceso = input.value;
        marcarRadios(root, "proceso");
        listoParaCalcular();
      });
    });

    // Botones de navegación
    $$("[data-ir]", root).forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var destino = parseInt(btn.getAttribute("data-ir"), 10);
        if (destino === 3) calcular();
        else irA(destino);
      });
    });

    // Reiniciar
    var reset = $("[data-reiniciar]", root);
    if (reset) {
      reset.addEventListener("click", function (e) {
        e.preventDefault();
        estado.preocupaciones = [];
        estado.downtime = null;
        estado.proceso = null;
        estado.resultado = null;
        $$("input", root).forEach(function (i) {
          i.checked = false;
          i.disabled = false;
          var pill = i.closest(".pill");
          if (pill) pill.classList.remove("is-on", "is-off");
        });
        actualizarBotonPaso1();
        irA(1);
      });
    }

    // Entradas directas desde las cards de familia
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-abrir-protocolo]");
      if (!a) return;
      e.preventDefault();
      var id = a.getAttribute("data-abrir-protocolo");
      var tags = (a.getAttribute("data-tags") || "").split(",").filter(Boolean);
      if (abrirProtocolo(id, tags)) irA(3);
    });

    // Volver / adelante del navegador
    window.addEventListener("popstate", function (ev) {
      var st = ev.state;
      if (st && st.vlabPaso) {
        if (st.vlabPaso === 3 && st.id) abrirProtocolo(st.id, estado.preocupaciones);
        irA(st.vlabPaso, { silencioso: true, sinScroll: true, foco: false });
      } else {
        irA(1, { silencioso: true, sinScroll: true, foco: false });
      }
    });

    // URL compartible: #protocolo=luz-renovacion
    // También cuando alguien pega el enlace con la página ya abierta.
    function desdeHash(opts) {
      var m = /(?:^|#|&)protocolo=([a-z0-9-]+)/i.exec(location.hash || "");
      if (!m) return false;
      if (!abrirProtocolo(m[1])) return false;
      irA(3, opts || { silencioso: true, foco: false });
      return true;
    }

    window.addEventListener("hashchange", function () {
      desdeHash({ silencioso: true, foco: false });
    });

    if (desdeHash()) {
      /* ya estamos en el paso 3 */
    } else {
      actualizarBotonPaso1();
      pasos.forEach(function (el) {
        el.hidden = el.getAttribute("data-paso") !== "1";
      });
    }

    root.classList.add("is-live");
  }

  function marcarRadios(scope, name) {
    $$('input[name="' + name + '"]', scope).forEach(function (i) {
      var pill = i.closest(".pill");
      if (pill) pill.classList.toggle("is-on", i.checked);
    });
  }

  function listoParaCalcular() {
    var btn = $("[data-ir='3']", root);
    if (btn) btn.disabled = !(estado.downtime && estado.proceso);
  }

  /* Enlaces sueltos de WhatsApp fuera del módulo (hero, cierre, footer) */
  function initWhatsAppGenerico() {
    $$("[data-wa]").forEach(function (a) {
      var texto = a.getAttribute("data-wa");
      a.setAttribute("href",
        "https://wa.me/" + D.CONTACTO.whatsapp + "?text=" + encodeURIComponent(texto));
    });
  }

  window.__VLAB_MOD__ = {
    init: initModuloProtocolo,
    initWhatsApp: initWhatsAppGenerico
  };
})();
