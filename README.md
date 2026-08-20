# VLAB Estética Avanzada — sitio web

Esta carpeta es el sitio completo, listo para subir a Hostinger arrastrando
la carpeta entera al Administrador de archivos. No hace falta instalar
nada ni ejecutar ningún comando para que funcione.

Antes de publicar, mirá **PENDIENTES.md**: son los datos y fotos que
todavía faltan confirmar (matrícula de la profesional, alguna foto, el
monto de la seña, etc.).

---

## Cómo ver el sitio antes de subirlo

Abrí el archivo `index.html` haciendo doble clic. Se abre en el navegador
y funciona igual que online, salvo el mapa (necesita internet).

---

## Cómo cambiar los precios

Todos los precios del sitio viven en **un solo lugar**:
`assets/js/data.js`.

1. Abrí ese archivo con el Bloc de notas (o cualquier editor de texto).
2. Vas a ver algo así, cerca del principio:

```js
var PRECIOS = {
  botox_completo:            367200,
  baby_botox:                324000,
  liposonix_brazos:           48000,
  piernas_celulitis:          26400,
  pack_peeling_3x2:           90000,
  pack_dermapen_3x2:          95000,
  pack_radiofrecuencia_3x2:   80000
};
```

3. Cambiá el número que quieras (sin puntos, sin el signo `$`). Por ejemplo,
   si el baby botox pasa a costar $340.000, dejalo así:

```js
  baby_botox:                340000,
```

4. Un poco más abajo en el mismo archivo está esta línea:

```js
var ACTUALIZADO = "08/2026";
```

   Cambiala al mes y año en que hiciste el cambio. Ese texto es el que
   se ve en la web como "Precios actualizados 08/2026".

5. Guardá el archivo y volvé a subirlo a Hostinger (alcanza con subir
   ese único archivo, no hace falta subir todo de nuevo).

El sitio va a mostrar el precio nuevo en todos los lugares donde aparece
ese precio — la tabla, las familias, el módulo de protocolo — porque todos
lo leen del mismo lugar. No hay que cambiarlo en varios sitios.

**Importante:** si cambiás `data.js`, también conviene cambiar la fecha
que aparece al final del nombre del archivo en `index.html`. Buscá esta
línea, cerca del final del archivo:

```html
<script defer src="assets/js/data.js?v=20260820"></script>
```

Cambiá `20260820` por la fecha de hoy en formato añomesdía (por ejemplo,
15 de setiembre de 2026 sería `20260915`). Esto es para que el navegador
de tus clientas no siga mostrando los precios viejos que tenía guardados.
Si no lo cambiás, no rompe nada, pero puede tardar un poco más en
actualizarse en las computadoras que ya visitaron el sitio antes.

---

## Cómo activar o desactivar la promo

En el mismo archivo `assets/js/data.js`, buscá el bloque `PROMO`:

```js
var PROMO = {
  activa: true,
  ...
```

- Para **sacar la promo** de la web: cambiá `activa: true` por
  `activa: false`. El bloque entero desaparece solo, no hace falta borrar
  nada más.
- Para **cambiar el texto o los precios de la promo**: son las líneas
  `titulo`, `detalle` y `items` del mismo bloque.

---

## Cómo cambiar una foto

1. Andá a la carpeta `assets/img/`.
2. Buscá el archivo que querés reemplazar (por ejemplo, `hero-sala.webp`).
3. Reemplazalo por tu foto nueva, **con el mismo nombre de archivo**.
   Si tu foto no es `.webp`, convertila primero (hay conversores online
   gratuitos, buscá "convertir a webp") o pedile a quien te ayude con la
   web que la procese con `tools/build_images.py`.
4. Listo. No hace falta tocar el HTML.

Los archivos que dicen `ph-` al principio (por ejemplo
`ph-familia-cuerpo.svg`) son los espacios reservados para fotos que
todavía no tenemos — están listados en `PENDIENTES.md`.

---

## El módulo "Encontrá tu protocolo"

Es el corazón del sitio: la visitante contesta tres preguntas rápidas y
la web le arma una ficha con el protocolo sugerido, que termina en un
botón de WhatsApp con el mensaje ya escrito.

Eso es lo que más te ahorra trabajo: en vez de recibir un "hola, info"
que hay que empezar a preguntar de cero, vas a recibir mensajes del tipo:

> *"Hola VLAB. Entré desde la web. Me interesa el protocolo Luz y
> renovación para manchas y textura y poros. ¿Podemos coordinar una
> evaluación?"*

Si en algún momento agregás un protocolo nuevo o cambiás uno existente,
eso también se edita en `assets/js/data.js`, en el bloque `PROTOCOLOS`.
Cada protocolo tiene sus datos bien separados (nombre, tecnologías, en
cuántas sesiones se ve, qué NO resuelve, etc.), así que aunque el archivo
se vea largo, cada protocolo es un bloque independiente y no hace falta
entender el resto para tocar uno solo.

---

## Cómo subir el sitio a Hostinger

1. Entrá al Administrador de archivos de Hostinger.
2. Andá a la carpeta `public_html` (o la carpeta raíz de tu dominio).
3. Subí **todo el contenido** de esta carpeta (no la carpeta en sí, sino
   lo que hay adentro: `index.html`, `assets/`, `lib/`, etc.) directamente
   ahí adentro.
4. Asegurate de que el archivo `.htaccess` también se haya subido — a
   veces los administradores de archivos ocultan los archivos que
   empiezan con punto. Si no lo ves, activá "mostrar archivos ocultos".

Después de cada cambio que subas, si no ves el cambio reflejado al
recargar la página, probá con Ctrl+Shift+R (recarga forzada). El sitio
ya está configurado para que los cambios se vean rápido, pero a veces el
navegador guarda una copia vieja.

---

## Qué NO se toca sin ayuda técnica

Estos archivos son el motor del sitio. Se puede mirar, pero conviene no
editarlos sin saber qué se está haciendo, porque un error de tipeo ahí
sí puede romper la web (a diferencia de `data.js`, donde el peor error
posible es un precio mal escrito):

- `index.html`, `gracias.html`, `aviso-legal.html`
- `assets/css/styles.css`
- `assets/js/main.js` y `assets/js/protocolo.js`
- `lib/` (las animaciones)
- `.htaccess`

La carpeta `tools/` no se sube a Hostinger — son los scripts que se usaron
para generar las imágenes. Podés borrarla si querés una carpeta más
liviana, no afecta al sitio.
