# Pendientes — VLAB Estética Avanzada

Todo lo que está marcado con `⚠️` en este documento necesita un dato o un
archivo de la clienta antes de publicar el sitio. El código ya tiene estos
puntos marcados con `data-verify="true"`, así que son fáciles de encontrar
si buscás ese texto en los archivos.

Nada de esto bloquea abrir el sitio y mostrarlo — todo tiene un respaldo
razonable (un placeholder honesto o un dato tomado de fuente pública) para
que la web nunca se vea rota o a medio hacer.

---

## 1 · ⚠️ Lo más urgente: de quién son las fotos de antes y después

**Esto hay que resolverlo antes de publicar. No es un detalle de diseño.**

Las tres imágenes de antes/después que están hoy en la sección Evidencia
(manchas, adiposidad y tatuaje) **no son de pacientes de VLAB**. Una de
ellas, la de manchas, venía con la marca de agua de otra clínica
—*Cliniem, medicina estética y cirugía plástica*— visible sobre la
imagen. Al recortarla para el comparador la marca de agua quedó afuera,
así que **en la web no se ve**, pero la foto sigue siendo de otra clínica.

Publicarlas como resultados de VLAB tiene dos problemas concretos:

1. **Derechos sobre la imagen.** Son fotos de terceros. La clínica dueña
   puede reclamar, y la marca de agua prueba el origen.
2. **Publicidad engañosa.** Mostrar resultados ajenos como propios es
   riesgoso para cualquier negocio, y más para uno de salud/estética:
   expone a una denuncia ante Defensa del Consumidor y daña la
   credibilidad que es justamente la ventaja competitiva de VLAB.

**Las opciones son tres, y la decisión es de la clienta:**

- **Reemplazarlas por casos propios de VLAB.** Es lo recomendado. Tienen
  material real: en el Instagram hay al menos dos casos publicados
  (remoción de tatuaje con láser y un Morpheus de estrías).
- **Sacar la sección Evidencia** hasta tener fotos propias.
- **Dejar estas imágenes** asumiendo el riesgo. Si se elige esto, como
  mínimo hay que aclarar en el pie que son imágenes ilustrativas y no
  casos del consultorio — pero entonces dejan de servir como evidencia,
  que es todo el sentido de la sección.

### Cómo tienen que ser las fotos propias cuando las saquen

- **El mismo encuadre en las dos tomas.** Misma distancia, mismo ángulo,
  misma zona ocupando el mismo lugar del cuadro. Si el "antes" está de
  cerca y el "después" de lejos, la comparación no se entiende.
- **La misma luz.** Sacar las dos en el mismo lugar del consultorio y a
  la misma hora del día si se puede. Una diferencia de luz puede parecer
  un resultado que no es.
- **Vertical**, de al menos 1000 px de alto.
- **Sin filtros ni retoque.** Además de que se nota, cualquier retoque
  sobre una foto de resultado es un problema legal.
- **Con autorización escrita de la paciente** para usar la imagen en la
  web (ver punto 3).

Los archivos van a `assets/img/` con estos nombres exactos, en `.webp`:
`ba-manchas-antes` / `ba-manchas-despues`, `ba-cuerpo-antes` /
`ba-cuerpo-despues`, `ba-tatuaje-antes` / `ba-tatuaje-despues`.

---

## 2 · Fotos que todavía faltan

| Dónde | Archivo placeholder | Qué se necesita |
|---|---|---|
| Cómo llegar — Fachada | `ph-fachada.svg` | Foto de la entrada de Soles Solárium desde la vereda de Av. Rafael Núñez. Es la foto que más turnos salva: resuelve la confusión de "el local estaba cerrado" que generó una de las reseñas negativas en Google. |
| Quién te atiende | `ph-profesional.svg` | Retrato de la profesional a cargo. Hay material posible en el Instagram de VLAB, pero conviene pedir uno nuevo, pensado para este uso. |

### Sobre la foto del hero

La foto grande de la portada tampoco es de VLAB. Es una foto de
tratamiento facial genérica y funciona bien, pero cuando haya una foto
propia del consultorio conviene reemplazarla: es más honesto y
diferencia más. No corre el mismo riesgo que las de antes/después,
porque no está afirmando un resultado.

Los archivos originales quedaron en `assets/photos/source/`. El script
que genera lo de `assets/img/` es `tools/build_images.py`; los espacios
reservados los genera `tools/build_placeholders.py`.

**Logo original:** el wordmark `VLΛB` está armado en HTML/CSS (no es una
imagen), así que no depende de un archivo. Si la clienta tiene el logo
original en vector, se puede reemplazar el favicon y el `og-image` sin
tocar el resto del sitio.

---

## 3 · Datos del negocio a confirmar

| Dato | Dónde aparece | Qué se asumió |
|---|---|---|
| Sede José Roque Funes 1145, ¿sigue activa? | Sección "Cómo llegar", pestaña de sede 2 | Se dejó como sede a confirmar, con aviso explícito para que quien llegue hasta ahí escriba antes de ir. |
| Días de atención | Sección "Cómo llegar" y JSON-LD del `<head>` | Se puso de lunes a viernes, 9 a 20 h, tomado de "cierra 20:00" del brief. Falta confirmar si abre sábados. |
| Monto de la seña | "Cómo es un turno", paso 03 | No se menciona un monto — sólo se dice que existe y que se descuenta del total. |
| Política de confirmación (24 h antes) | "Cómo es un turno", paso 04 | Se describió como está en el brief. Confirmar que sigue siendo así. |
| Tolerancia de horario | "Cómo es un turno", paso 05 | No se puso un número de minutos — se dejó genérico ("llegás 5 minutos antes"). |
| Estacionamiento / cómo se llega en colectivo | "Cómo llegar" | Se dejó una frase genérica invitando a preguntar por WhatsApp. |
| Nombre y matrícula de la profesional a cargo | Sección "Quién te atiende" | **No se inventó ningún dato.** El bloque queda con una nota visible pidiendo esta información antes de publicar. |
| Nombre y matrícula del profesional médico (inyectables) | Secciones "Medicina estética" y aviso legal | Mismo caso: no se inventó nada. |
| Razón social y CUIT | `aviso-legal.html` | Pendiente para el aviso legal. |
| Constancia de consentimiento de imagen de cada caso mostrado | `aviso-legal.html` | Ver el punto 1: hoy las fotos de antes/después no son de pacientes de VLAB, así que no hay consentimiento que archivar. Cuando se reemplacen por casos propios, hay que guardar la autorización firmada de cada paciente. |
| Vigencia exacta de la promo 3×2 | `assets/js/data.js`, objeto `PROMO` | Se puso "Agosto 2026" como vigencia. Cuando cambie o se dé de baja, se edita ese único archivo (ver README.md). |
| WhatsApp con o sin el 9 | Todo el sitio usa `5493513396911` | Es el formato estándar para wa.me con números argentinos. Si algún link no abre bien al probarlo desde un celular, es lo primero a revisar. |
| Instagram con 9.747 seguidores / Facebook abandonado | No se muestran cifras de seguidores en la web (se decidió no ponerlas: cambian todo el tiempo y no es información que el visitante necesite para decidir) | — |

---

## 4 · Legal

- El aviso legal (`aviso-legal.html`) es un texto base razonable pero
  **no reemplaza una revisión de un abogado**, en especial la parte de
  datos personales (Ley 25.326) y la de publicidad de servicios de salud/estética.
- Toda sección de resultados lleva el disclaimer *"Resultados individuales.
  Cada protocolo se define tras evaluación profesional"*. Medicina estética
  además lleva *"Procedimientos realizados por profesional médico
  matriculado"*. Ninguna promesa de resultado quedó en el sitio — revisalo
  igual antes de publicar.

---

## 5 · Cómo se marcan estos puntos en el código

Buscá `data-verify="true"` en los archivos `.html` — cada uno está al lado
del dato que falta confirmar. Los comentarios `⚠️ VERIFICAR` de este
documento son la versión legible de esas mismas marcas.
