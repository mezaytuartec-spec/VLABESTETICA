/* =============================================================
   VLAB · assets/js/data.js
   -------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE HAY QUE TOCAR PARA ACTUALIZAR
   PRECIOS, PROMO Y TEXTOS DE LOS PROTOCOLOS.

   Si cambiás algo acá, cambiá también el ?v=... de index.html
   (ver README.md, sección "Cómo actualizar precios").
   ============================================================= */

(function () {
  "use strict";

  /* -----------------------------------------------------------
     1. FECHA DE ACTUALIZACIÓN
     Se muestra en pantalla como "Precios actualizados 08/2026".
     Cambiala cada vez que toques un precio.
     ----------------------------------------------------------- */
  var ACTUALIZADO = "08/2026";

  /* -----------------------------------------------------------
     2. PRECIOS (en pesos argentinos)
     Escribí sólo el número, sin puntos ni signo $.
     El sitio los formatea solo.
     ----------------------------------------------------------- */
  var PRECIOS = {
    botox_completo:            367200,  // frente + entrecejo + patas de gallo · 30 min
    baby_botox:                324000,  // 60 min
    liposonix_brazos:           48000,  // 30 min
    piernas_celulitis:          26400,  // 30 min
    pack_peeling_3x2:           90000,  // pack 3 sesiones
    pack_dermapen_3x2:          95000,  // pack 3 sesiones
    pack_radiofrecuencia_3x2:   80000   // pack 3 sesiones
  };

  /* -----------------------------------------------------------
     3. PROMO VIGENTE
     Hay UN solo bloque de promo en toda la web.
     Para que desaparezca: poné activa: false. No hace falta nada más.
     ----------------------------------------------------------- */
  var PROMO = {
    activa: true,
    etiqueta: "PROMO VIGENTE",
    titulo: "Packs 3×2 en faciales",
    detalle: "Tres sesiones al precio de dos en peeling, dermapen y radiofrecuencia. " +
             "Son protocolos que igual necesitan tres sesiones para dar resultado: " +
             "el pack no acorta el proceso, acompaña el precio.",
    items: [
      { nombre: "3×2 Peeling",          precio: "pack_peeling_3x2" },
      { nombre: "3×2 Dermapen",         precio: "pack_dermapen_3x2" },
      { nombre: "3×2 Radiofrecuencia",  precio: "pack_radiofrecuencia_3x2" }
    ],
    vigencia: "Agosto 2026",
    vigencia_verificar: true   // ⚠️ confirmar fecha de corte con la clienta
  };

  /* -----------------------------------------------------------
     4. FINANCIACIÓN Y MEDIOS DE PAGO
     ----------------------------------------------------------- */
  var PAGOS = "Consultá financiación en 3 cuotas sin interés y descuento por efectivo o transferencia.";

  /* -----------------------------------------------------------
     5. LAS 13 PREOCUPACIONES DEL MÓDULO DE DIAGNÓSTICO
     El id es el que enlaza con los tags de cada protocolo.
     ----------------------------------------------------------- */
  var PREOCUPACIONES = [
    { id: "manchas",           label: "manchas" },
    { id: "acne",              label: "acné y marcas" },
    { id: "textura",           label: "textura y poros" },
    { id: "rosacea",           label: "rosácea o rojeces" },
    { id: "lineas",            label: "líneas de expresión" },
    { id: "flacidez-facial",   label: "flacidez facial" },
    { id: "papada",            label: "papada y contorno" },
    { id: "ojeras",            label: "ojeras" },
    { id: "adiposidad",        label: "adiposidad localizada" },
    { id: "celulitis",         label: "celulitis" },
    { id: "flacidez-corporal", label: "flacidez corporal" },
    { id: "capilar",           label: "caída de cabello" },
    { id: "tatuaje",           label: "tatuaje o microblading que quiero borrar" }
  ];

  /* -----------------------------------------------------------
     6. LAS 5 FAMILIAS
     Reagrupan las 12 categorías reales de la agenda.
     ----------------------------------------------------------- */
  var FAMILIAS = [
    {
      id: "A",
      slug: "calidad-de-piel",
      nombre: "Calidad de piel",
      tecnologias: "Higiene profunda · Peelings químicos · Dermapen · Alta frecuencia",
      para_quien: "Piel apagada, poros dilatados, marcas de acné, textura irregular. " +
                  "Es la base sobre la que después apoya todo lo demás.",
      desde: "pack_peeling_3x2",
      desde_nota: "pack de 3 sesiones",
      dolor: "bajo",
      downtime: "0–48 h",
      sesiones: "3 a 6",
      foto: "assets/img/detalle-peeling.webp",
      alt: "Manos con guantes preparando un peeling químico en el consultorio de VLAB",
      protocolos: ["piel-limpia", "luz-renovacion"],
      categorias: "Higiene + protocolos combinados · Belleza de espalda · Pack de sesiones faciales"
    },
    {
      id: "B",
      slug: "luz-y-pigmento",
      nombre: "Luz y pigmento",
      tecnologias: "Luz Pulsada Intensa (IPL) · Láser Pico Segundo",
      para_quien: "Manchas, melasma, rosácea, capilares, y tatuajes o microblading que " +
                  "querés sacar. Todo lo que es un problema de pigmento o de vaso, no de textura.",
      desde: null,
      desde_nota: "según cantidad de zonas",
      dolor: "medio",
      downtime: "24–72 h",
      sesiones: "4 a 10",
      foto: "assets/img/detalle-laser.webp",
      alt: "Aplicación de láser con gafas de protección en el consultorio de VLAB",
      protocolos: ["luz-renovacion", "borrado-pigmento"],
      categorias: "Fotorejuvenecimiento con luz · IPL + Láser Pico Segundo"
    },
    {
      id: "C",
      slug: "firmeza-y-contorno",
      nombre: "Firmeza y contorno",
      tecnologias: "HIFU 25D · Morpheus · Radiofrecuencia INDIBA 448 kHz",
      para_quien: "Flacidez facial, papada, óvalo que perdió definición, líneas que ya no " +
                  "se van solas. Trabaja en profundidad: por eso tarda y por eso dura.",
      desde: "pack_radiofrecuencia_3x2",
      desde_nota: "radiofrecuencia, pack de 3",
      dolor: "medio",
      downtime: "0–5 días",
      sesiones: "1 a 3",
      foto: "assets/img/detalle-micro.webp",
      alt: "Cabezal de radiofrecuencia con microagujas apoyado sobre la piel",
      protocolos: ["firmeza-facial", "morpheus-profundo"],
      categorias: "Premium Morpheus · HIFU 25D · Contorno de ojos y párpados"
    },
    {
      id: "D",
      slug: "cuerpo-y-adiposidad",
      nombre: "Cuerpo y adiposidad",
      tecnologias: "Liposonix 360 · HIMFU · Crioradio · Maderoterapia · Drenaje linfático MTR",
      para_quien: "Adiposidad localizada, celulitis, piernas pesadas, flacidez corporal, " +
                  "modelado de glúteos. Es la familia más progresiva de todas.",
      desde: "piernas_celulitis",
      desde_nota: "sesión de 30 min",
      dolor: "bajo",
      downtime: "0",
      sesiones: "6 a 10",
      foto: "assets/img/ph-familia-cuerpo.svg",
      alt: "Espacio reservado para una foto de aparatología corporal de VLAB",
      protocolos: ["contorno-corporal", "piernas-celulitis"],
      categorias: "Liposonix 360 · Piernas & celulitis · Modelado glúteo profesional"
    },
    {
      id: "E",
      slug: "medicina-estetica",
      nombre: "Medicina estética",
      tecnologias: "Toxina botulínica · Ácido hialurónico · Hidroxiapatita de calcio · PRP · Carboxiterapia",
      para_quien: "Cuando el trabajo es inyectable: líneas de expresión, volumen, " +
                  "bioestimulación y tratamiento capilar. Lo realiza profesional médico matriculado.",
      desde: "baby_botox",
      desde_nota: "baby botox, 60 min",
      dolor: "bajo",
      downtime: "0–24 h",
      sesiones: "1",
      foto: "assets/img/detalle-equipo.webp",
      alt: "Equipamiento de aparatología junto a la camilla en la sala de VLAB",
      protocolos: ["expresion", "capilar", "mirada"],
      categorias: "Medicina estética · Capilares",
      medico: true
    }
  ];

  /* -----------------------------------------------------------
     7. PROTOCOLOS
     Cada uno tiene:
       tags         → con qué preocupaciones matchea
       porque       → la explicación de la CAUSA, no del producto
       no_resuelve  → lo que este protocolo NO va a arreglar
                      (este bloque es el que genera confianza: no lo borres)
     ----------------------------------------------------------- */
  var PROTOCOLOS = [
    {
      id: "luz-renovacion",
      downtime_nivel: 1,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Luz y renovación",
      familia: "B",
      tags: ["manchas", "rosacea", "textura"],
      tecnologias: ["Luz Pulsada Intensa (IPL)", "Peeling químico", "Dermapen"],
      porque: "La mancha casi nunca es el problema: es el aviso. Es una piel que está " +
              "siendo estimulada —sol, calor, hormonas, roce— y ya no logra frenar la " +
              "producción de pigmento. Por eso el protocolo trabaja en dos frentes: " +
              "sacamos el pigmento que ya está y bajamos el estímulo que lo sigue fabricando.",
      sesiones: "4 a 6 sesiones, cada 21 días",
      cuando_se_ve: "Desde la segunda sesión. El resultado completo, a las 12 semanas.",
      downtime: "24 a 72 h de rojez y descamación leve",
      dolor: "medio",
      desde: "pack_peeling_3x2",
      desde_nota: "pack de 3 peelings",
      no_resuelve: [
        "No borra flacidez ni redefine el óvalo: eso es HIFU o Morpheus.",
        "No es permanente si seguís sin protector solar. La mancha vuelve.",
        "Si estás bronceada o venís de sol fuerte, hay que esperar. No es un capricho: es riesgo de quemadura."
      ],
      requiere_evaluacion: true
    },
    {
      id: "piel-limpia",
      downtime_nivel: 1,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Piel limpia",
      familia: "A",
      tags: ["acne", "textura", "manchas"],
      tecnologias: ["Higiene profunda", "Peeling químico", "Dermapen", "Alta frecuencia"],
      porque: "Cuando la piel está congestionada, todo lo que le pongas encima rinde menos. " +
              "Primero se descongestiona y se ordena la barrera; recién después tiene sentido " +
              "hablar de marcas o de textura. Es el orden, no el atajo.",
      sesiones: "4 a 6 sesiones, cada 15 a 21 días",
      cuando_se_ve: "La primera sesión ya se nota. Lo que cambia de verdad se ve al mes y medio.",
      downtime: "Ninguno en higiene. 24 a 48 h si hay peeling.",
      dolor: "bajo",
      desde: "pack_peeling_3x2",
      desde_nota: "pack de 3 sesiones",
      no_resuelve: [
        "No reemplaza el tratamiento médico del acné activo severo. Si estás con isotretinoína, hay que coordinar.",
        "No elimina cicatrices profundas en pozo: para eso va Morpheus o dermapen sostenido.",
        "No sostiene el resultado sin rutina en casa. La sesión es un tercio del trabajo."
      ],
      requiere_evaluacion: true
    },
    {
      id: "borrado-pigmento",
      downtime_nivel: 1,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Borrado de pigmento",
      familia: "B",
      tags: ["tatuaje"],
      tecnologias: ["Láser Pico Segundo"],
      porque: "El láser no borra la tinta: la rompe en partículas tan chicas que tu propio " +
              "sistema linfático puede llevárselas. Por eso hay que espaciar las sesiones. " +
              "El tiempo entre una y otra no es demora: es la parte del trabajo que hace tu cuerpo.",
      sesiones: "6 a 10 sesiones, cada 6 a 8 semanas",
      cuando_se_ve: "Cada sesión aclara. El cambio grande, entre la tercera y la quinta.",
      downtime: "48 a 72 h con costra fina. Se cuida y se cae sola.",
      dolor: "medio",
      desde: null,
      desde_nota: "depende del tamaño, los colores y la antigüedad",
      no_resuelve: [
        "No todos los tatuajes desaparecen al 100 %. Los verdes, celestes y algunos rojos son los más resistentes.",
        "No se puede acelerar juntando sesiones: el intervalo es lo que permite que el cuerpo elimine la tinta.",
        "El microblading a veces vira de color antes de aclarar. Se avisa en la evaluación, no después."
      ],
      requiere_evaluacion: true
    },
    {
      id: "firmeza-facial",
      downtime_nivel: 0,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "ambos",
      nombre: "Tensado profundo",
      familia: "C",
      tags: ["flacidez-facial", "papada", "lineas"],
      tecnologias: ["HIFU 25D", "Radiofrecuencia INDIBA 448 kHz"],
      porque: "La flacidez no se resuelve en la superficie, porque no empieza ahí. El HIFU " +
              "trabaja en el plano donde está el sostén real del rostro y deja una señal para " +
              "que tu piel fabrique colágeno nuevo. Ese colágeno tarda semanas en formarse. " +
              "Por eso el resultado aparece cuando ya te olvidaste de la sesión.",
      sesiones: "1 sesión, con refuerzo a los 6 u 8 meses",
      cuando_se_ve: "A las 6 semanas empieza. El pico, a los 3 meses.",
      downtime: "Ninguno. Puede quedar sensibilidad un par de días.",
      dolor: "medio",
      desde: "pack_radiofrecuencia_3x2",
      desde_nota: "radiofrecuencia; el HIFU se cotiza por zona",
      no_resuelve: [
        "No baja peso ni reemplaza una cirugía. Si la flacidez es muy avanzada, te lo vamos a decir en la evaluación.",
        "No mejora manchas ni textura: son otros protocolos.",
        "No da resultado inmediato. Si necesitás algo para el sábado, este no es."
      ],
      requiere_evaluacion: true
    },
    {
      id: "morpheus-profundo",
      downtime_nivel: 2,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Morpheus",
      familia: "C",
      tags: ["textura", "acne", "flacidez-facial", "lineas", "flacidez-corporal"],
      tecnologias: ["Morpheus (radiofrecuencia con microagujas)", "Dermapen"],
      porque: "Es una lesión controlada. Se abre un canal mínimo en la piel y se entrega " +
              "energía en profundidad, y la piel responde reparando: colágeno nuevo, más denso. " +
              "Suena agresivo y no lo es, pero sí necesita que respetes los días de después.",
      sesiones: "3 sesiones, cada 4 a 6 semanas",
      cuando_se_ve: "A los 30 días de la primera. El resultado sigue mejorando hasta el sexto mes.",
      downtime: "3 a 5 días de rojez y aspecto de piel de naranja fina",
      dolor: "medio",
      desde: "pack_dermapen_3x2",
      desde_nota: "dermapen, pack de 3; Morpheus se cotiza por zona",
      no_resuelve: [
        "No es para hacer justo antes de un evento. Necesita cinco días de margen.",
        "No borra manchas: puede incluso oscurecer si hay sol de por medio sin cuidado.",
        "No sustituye al HIFU cuando lo que cayó es el sostén profundo."
      ],
      requiere_evaluacion: true
    },
    {
      id: "mirada",
      downtime_nivel: 1,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Contorno de ojos",
      familia: "C",
      tags: ["ojeras", "lineas"],
      tecnologias: ["Carboxiterapia", "Dermapen", "Peeling específico de párpado", "Ácido hialurónico"],
      porque: "Hay tres ojeras distintas y se tratan distinto: la de pigmento, la vascular " +
              "—esa violácea que se nota más cuando dormís poco— y la de surco, que es sombra " +
              "por pérdida de volumen. Tratar la equivocada no da resultado. Por eso este " +
              "protocolo empieza sí o sí con evaluación.",
      sesiones: "4 a 6 sesiones, cada 15 días",
      cuando_se_ve: "A la tercera sesión.",
      downtime: "0 a 24 h",
      dolor: "bajo",
      desde: null,
      desde_nota: "según el tipo de ojera",
      no_resuelve: [
        "No corrige bolsas por grasa herniada: eso es cirugía.",
        "No compensa el descanso. Si dormís cinco horas, la ojera vascular vuelve.",
        "No cambia una ojera de surco muy marcada sin relleno."
      ],
      requiere_evaluacion: true
    },
    {
      id: "contorno-corporal",
      downtime_nivel: 0,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Contorno corporal",
      familia: "D",
      tags: ["adiposidad", "flacidez-corporal"],
      tecnologias: ["Liposonix 360", "HIMFU", "Crioradio", "Maderoterapia"],
      porque: "La adiposidad localizada es la que no se va con dieta ni con gimnasio, porque " +
              "no responde igual que el resto de la grasa. Este protocolo la trabaja con " +
              "ultrasonido focalizado y después acompaña el drenaje para que el cuerpo la elimine. " +
              "Empezar en marzo para verse en primavera no es exageración: es el tiempo que tarda.",
      sesiones: "6 a 10 sesiones semanales",
      cuando_se_ve: "A la cuarta sesión se empieza a medir la diferencia.",
      downtime: "Ninguno",
      dolor: "bajo",
      desde: "liposonix_brazos",
      desde_nota: "Liposonix brazos, 30 min",
      no_resuelve: [
        "No es un método para bajar de peso. Si el objetivo es la balanza, esto no lo hace.",
        "No sostiene el resultado sin hábitos. La grasa tratada no vuelve, pero la de al lado sí puede crecer.",
        "No corrige flacidez marcada de posparto o posquirúrgica por sí solo."
      ],
      requiere_evaluacion: true
    },
    {
      id: "piernas-celulitis",
      downtime_nivel: 0,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Piernas y celulitis",
      familia: "D",
      tags: ["celulitis", "adiposidad"],
      tecnologias: ["Radiofrecuencia INDIBA 448 kHz", "Drenaje linfático MTR", "Crioradio", "Maderoterapia"],
      porque: "La celulitis no es grasa: es un problema de tabiques y de circulación. Por eso " +
              "una persona delgada puede tenerla. El protocolo mueve líquido, mejora la " +
              "microcirculación y trabaja el tejido: en ese orden, y sostenido.",
      sesiones: "8 a 10 sesiones semanales",
      cuando_se_ve: "La sensación de pierna liviana, desde la primera. Lo visible, a la sexta.",
      downtime: "Ninguno",
      dolor: "bajo",
      desde: "piernas_celulitis",
      desde_nota: "sesión de 30 min",
      no_resuelve: [
        "No hay protocolo que elimine la celulitis para siempre. Se mejora y se mantiene.",
        "No compensa el sedentarismo ni la retención por sal. Ahí el cuerpo gana.",
        "No trabaja flacidez de piel: para eso se suma HIMFU o Morpheus corporal."
      ],
      requiere_evaluacion: true
    },
    {
      id: "expresion",
      downtime_nivel: 0,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "rapido",
      nombre: "Líneas de expresión",
      familia: "E",
      tags: ["lineas", "flacidez-facial"],
      tecnologias: ["Toxina botulínica", "Ácido hialurónico"],
      porque: "La línea de expresión empieza siendo dinámica —aparece cuando gesticulás— y con " +
              "los años se queda marcada en reposo. Cuanto antes se relaja el músculo, menos " +
              "se graba. No se trata de no tener expresión: se trata de que el gesto no se " +
              "convierta en surco.",
      sesiones: "1 sesión, se repite cada 4 a 6 meses",
      cuando_se_ve: "A las 72 h empieza. El resultado final, a los 14 días.",
      downtime: "Ninguno. No hacer ejercicio ni acostarse por 4 h.",
      dolor: "bajo",
      desde: "baby_botox",
      desde_nota: "baby botox, 60 min",
      medico: true,
      no_resuelve: [
        "No levanta piel caída: la toxina relaja músculo, no tensa tejido.",
        "No es permanente. A los 4 o 6 meses el músculo recupera su fuerza.",
        "No se aplica en embarazo ni lactancia."
      ],
      requiere_evaluacion: true
    },
    {
      id: "capilar",
      downtime_nivel: 0,          // 0 ninguno · 1 un par de dias · 2 una semana
      proceso: "sostenido",
      nombre: "Protocolo capilar",
      familia: "E",
      tags: ["capilar"],
      tecnologias: ["Mesoterapia capilar", "Alta frecuencia", "PRP"],
      porque: "El pelo que se cae hoy se decidió hace tres meses. Por eso el capilar es el " +
              "protocolo más lento de todos y el que más se abandona antes de tiempo: " +
              "se empieza a ver cuando entra el ciclo siguiente, no antes.",
      sesiones: "8 sesiones, cada 15 días",
      cuando_se_ve: "A los 3 meses. Antes, no.",
      downtime: "Ninguno",
      dolor: "bajo",
      desde: null,
      desde_nota: "según protocolo",
      medico: true,
      no_resuelve: [
        "No devuelve pelo donde el folículo ya no existe.",
        "No reemplaza el estudio médico si la caída es por tiroides, anemia o estrés agudo. Eso se estudia primero.",
        "No funciona en 8 semanas. Si no podés sostener 4 meses, mejor no empezar."
      ],
      requiere_evaluacion: true
    }
  ];

  /* -----------------------------------------------------------
     8. PROTOCOLO DE FALLBACK
     Si nada matchea bien, se ofrece esto — que además es un
     servicio real de la agenda de VLAB.
     ----------------------------------------------------------- */
  var FALLBACK = {
    id: "diagnostico",
    downtime_nivel: 0,
    proceso: "ambos",
    nombre: "Diagnóstico y evaluación",
    familia: null,
    tags: [],
    tecnologias: ["Evaluación dermocosmética presencial"],
    porque: "Lo que contás no entra en un protocolo cerrado, y está bien: la mayoría de " +
            "los casos reales tampoco. Se empieza por donde se empieza siempre, mirando la piel.",
    sesiones: "1 consulta",
    cuando_se_ve: "Salís con el protocolo definido y el número de sesiones.",
    downtime: "Ninguno",
    dolor: "bajo",
    desde: null,
    desde_nota: "consultá el valor de la evaluación",
    no_resuelve: [
      "No es una sesión de tratamiento: es la instancia donde se define cuál corresponde."
    ],
    requiere_evaluacion: false
  };

  /* -----------------------------------------------------------
     9. CONTACTO
     ----------------------------------------------------------- */
  var CONTACTO = {
    telefono_visible: "0351 339-6911",
    telefono_link: "+543513396911",
    whatsapp: "5493513396911",
    instagram: "https://instagram.com/vlabestetica",
    agenda: "https://vlabestetica.site.agendapro.com/ar",
    sede1: {
      calle: "Av. Rafael Núñez 4159",
      detalle: "Oficina 1 · planta alta · dentro de Soles Solárium",
      barrio: "Cerro de las Rosas, Córdoba",
      cp: "X5000"
    },
    sede2: {
      calle: "José Roque Funes 1145",
      barrio: "Córdoba",
      verificar: true
    }
  };

  /* ----------------------------------------------------------- */

  window.__VLAB__ = {
    ACTUALIZADO: ACTUALIZADO,
    PRECIOS: PRECIOS,
    PROMO: PROMO,
    PAGOS: PAGOS,
    PREOCUPACIONES: PREOCUPACIONES,
    FAMILIAS: FAMILIAS,
    PROTOCOLOS: PROTOCOLOS,
    FALLBACK: FALLBACK,
    CONTACTO: CONTACTO
  };
})();
