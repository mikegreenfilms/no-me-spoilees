# ¡No me spoilees!

Juego de mesa 3D de pelis y series para 2 a 16 personas. La tele (o la compu) es el tablero y cada celular es un jugador. Gana el primero que cae justo en el centro y se queda con el Pop de Oro. Si el número sobra, rebota para atrás lo que sobra.

## Arrancar

1. Instalá [Node.js](https://nodejs.org) (versión 18 o más nueva) en una compu. Es la única vez que hace falta.
2. Doble clic en `iniciar.bat` (Windows) o `iniciar.command` (Mac/Linux). Se abre el juego.
3. Pasá esa pantalla a la tele: con un cable HDMI, o abriendo en el navegador de la tele la dirección «misma wifi» que aparece en la ventana negra.
4. Tocá **Crear sala**. Aparecen un QR y un código de 4 letras.
5. Cada jugador escanea el QR con su celular, en la misma wifi, y elige nombre y muñeco. En la tele va apareciendo cada muñeco con su nombre.
6. Cuando estén todos, **¡Que empiece la función!** Se puede arrancar desde la tele o desde el primer celular que entró.

¿Jugás solo? Tocá **Jugar solo con bots**.

**Para que los celulares graben con el micrófono** el navegador exige una conexión segura (https). Hay dos caminos:

- `iniciar-internet.bat` (o `npm run publico` en la terminal) abre un túnel temporal de Cloudflare y te da una dirección https. Abrí esa dirección en la tele. Sirve también para jugar con gente que está en otra casa.
- Subirlo gratis a Render: los pasos están en `SUBIR-A-INTERNET.md`.

Sin https igual se juega: en el doblaje, el celular te deja grabar con su app de audio y elegir el archivo.

## Reglas

- En tu turno tirás el dado: deslizás hacia arriba, sacudís el celular o tocás el botón.
- La casilla donde caés manda: desafío, castigo o premio.
- **Ganás el desafío:** +2 casilleros y un pop. **Lo perdés:** −1. Esos movimientos no activan la casilla nueva.
- En los desafíos de adivinar juegan todos. Si el de turno falla, el primero que acertó le roba la escena y avanza 1.
- **Pops:** todos arrancan con uno. Con 2 pops sumás +2 a tu tirada (empujón) o hacés retroceder 2 a un rival (popazo).
- En las votaciones, el empate favorece al jugador.
- **Pausa:** botón en la tele (o la tecla P) y en cada celular. Volver al menú termina la partida y cierra la sala; para volver a jugar hay que crear otra.
- **Explicación de cada casilla:** la primera vez que sale una, aparece en la tele y en los celulares una ventana con dibujos que dice qué hay que hacer y cómo se gana. Arranca cuando el de turno toca «¡Entendido!» (o «Continuar» en la tele) y no vuelve a salir en esa sala. Mientras se juega la casilla, el botón rosa del celular («Soy bobo y no había entendido…») frena el juego y la muestra de nuevo.
- **Locutor:** se prende con el botón del micrófono en la tele y queda recordado. El cartel de cada casilla espera a que termine de hablar y 3 segundos más; en la explicación va marcando el dibujo que lee. Usa las voces en español del equipo (`public/js/voz.js`) y prefiere las rioplatenses.
- **Modo desarrollador:** el botón DESARROLLADOR del menú pide una contraseña y abre un panel para jugar cualquier casilla al toque, con celulares o solo, y anotar qué cambiar. La contraseña no está en el código: se define en la variable de entorno `CLAVE_DEV` (en Render: Environment). Sin esa variable, el modo queda cerrado.
- **Duración:** Corto (2 dados), Largometraje (1 dado) o Versión extendida (1 dado, y ganar un desafío avanza 1 en vez de 2). En las tres se llega al Pop de Oro con el número justo; en Corto, a 6 casillas o menos se tira un solo dado para poder embocar.

| Desafío | Qué hay que hacer |
|---|---|
| El Fotograma Miope | Un minuto al azar de una peli al azar, todo difuminado, como sin lentes |
| Musicalizador Trucho | Elegir canción y en qué segundo entra sobre una escena muda. Vota la sala |
| Doblaje de Dudosa Calidad | Grabar las voces de una escena famosa sin sonido. Después suena la original y se vota |
| Orejudo | Diez segundos de música: ¿de qué es? |
| Efectos Especiales de Dos Pesos | Hacer el sonido de una escena con lo que haya en la mesa |
| Cinco de Memoria, Cero Vergüenza | Cinco títulos de un actor o actriz en 30 segundos. Otro jugador es jurado |
| Contada por tu Tía | Una trama pésimamente resumida |
| Jeroglífico Millennial | Una peli en emojis |
| Mimo sin Presupuesto | Actuarla sin hablar |
| El Traductor Borracho | Del título en castellano al original |
| Contala como Puedas | Otro jugador te cuenta una peli sin decir el título ni 5 palabras prohibidas. Un minuto: si sale, avanzás 2 y quien contó avanza 1; si no, retroceden 1 los dos |
| Piña por la Última Butaca | Duelo de reflejos contra quien elijas |
| Código de Barras con Peluca | Personajes hechos con franjas de colores, de la cabeza a los pies: decir quién es o de dónde sale |
| Encuentra al Infiltrado | Cuatro fotos de actores y una peli: marcar al que no trabajó ahí |
| ¿Quién lo Dijo? | Una frase y cuatro escenas parecidas: elegir en cuál se dice, y después verla |
| Cronología de Videoclub | Ordenar cuatro pelis por año |

| Castigo | Efecto |
|---|---|
| Te Spoilearon el Final | Tirás el dado y retrocedés lo que salga |
| Tanda Publicitaria | Perdés el próximo turno |
| Reboot que Nadie Pidió | Cambiás de lugar con quien viene detrás |
| Se Sentó Uno con Sombrero | Tu próxima tirada vale la mitad |
| Actor de Método | Un personaje hasta tu próximo turno. Si te salís, los demás tocan ¡CORTEN! y retrocedés 1 |
| Crítico Amargado | Te saca todos los pops |

| Premio | Efecto |
|---|---|
| Pop con Manteca Ajeno | +2 pops |
| Alfombra Roja (es una Toalla) | +3 casilleros |
| Función Doble | Tirás de nuevo |
| El Doble de Riesgo Faltó | Par +6, impar −4, o te bajás y avanzás 1 |
| Dos Nenes en un Sobretodo | Cambiás de lugar con quien va adelante |

## Cambiar el contenido

Todo está en `public/js/contenido.js`: pelis, emojis, tramas, escenas para doblar, actores y personajes. Para agregar una peli copiá una línea y cambiá los datos. `yt` es lo que va después de `v=` en la dirección de YouTube. Si un video se borra o no se deja reproducir, el juego prueba con otro solo. En `ESCENAS`, `desde` es el segundo en que arranca el pedazo a doblar. **Editar sala** (al crear una sala): solo pelis, solo series, categorías y hasta 16 jugadores. La categoría de cada título está en `c:` dentro de `public/js/contenido.js` (y `serie:1` si es serie); los filtros viven en `public/js/categorias.js`.

**Personajes a medida**: `public/personaje.html` arma la ficha con colores y accesorios y la guarda en el dispositivo que la creó. Los accesorios están en `public/js/munecos.js`, hechos con formas simples de three.js: para sumar uno alcanza con agregarle una línea.

Los nombres y el orden de las casillas están en `public/js/casillas.js`. Los personajes de Código de Barras con Peluca están en `public/js/barras.js`, una línea por personaje. Los personajes de Se Destiñó en el Lavarropas están en `public/js/colores.js`: cada línea dice qué se destiñó, de qué color era y qué imagen de Wikipedia o Commons usa. El color se borra en el momento, en la tele; las imágenes no están en el proyecto y siguen siendo de sus dueños. Los elencos de Encuentra al Infiltrado y las frases de ¿Quién lo Dijo? están en `public/js/elencos.js`; las fotos de actores se piden en el momento a Wikipedia (solo las de licencia libre) y se muestra quién las sacó.

## Videos en español latino

En `contenido.js`, `LATINO` une cada título con su tráiler doblado al español latino, y `HABLADAS` lista los títulos que ya son en español. En las casillas de video y en las respuestas, el juego elige 9 de cada 10 veces un título de esas dos listas. Si el doblado no anda, pasa al original con subtítulos en español (los del video o la traducción automática de YouTube, cuando el video los permite). Para sumar uno, agregá una línea a `LATINO` con el título exacto y el id. El botón para revisar clips del modo desarrollador avisa cuáles dejaron de andar.

## Música, video y derechos

- **Spotify no está integrado a propósito.** Su [política para desarrolladores](https://developer.spotify.com/policy) prohíbe usar la plataforma para crear juegos y sincronizar canciones con video.
- La música sale del buscador público de iTunes: fragmentos de 30 segundos, sin cuenta ni clave. Sus condiciones también limitan el uso a promocionar la tienda.
- Los videos usan el reproductor oficial de YouTube.
- Si pensás publicarlo o cobrar, antes hay que resolver licencias de música y de clips, o usar material propio.

## Cómo está hecho

- `server.js`: archivos, salas con código y grabaciones (en memoria, 20 minutos). No guarda datos.
- `public/js/pantalla.js` y `retos.js`: reglas y desafíos. Corren en la pantalla grande.
- `public/js/celular.js`: el mando. `mundo.js` y `base3d.js`: el 3D (Three.js y física de dados con cannon-es).
- `public/js/guias.js`: los textos y dibujos de la explicación de cada casilla. Si cambian los segundos o las reglas de un desafío en `retos.js`, hay que cambiarlos también ahí.
- `sala.js`: las salas de la versión en línea (artefacto de Claude), que no usa este servidor.
- `herramientas/`: el arte. `1_geometria.py` calcula el espiral, `2_pintar.mjs` pinta el tablero y `4_hornear.py` modela todo en Blender (`pip install bpy`) y hornea la iluminación global con Cycles. (`pip install bpy shapely`; completo tarda unos 25 minutos. Con `--tablero` rehace solo las casillas, con `--vertices` solo la utilería y con `--ver` deja vistas previas en `/tmp` sin tocar nada.)

`herramientas/5_fichas.py` modela y exporta solo los ocho personajes (tarda unos 15 segundos). Después de correrlo hay que subir `VERSION` en `public/js/base3d.js`.

Si la compu anda lenta, abrí `http://localhost:3000/?liviano`.

## Rendimiento: el juego se adapta solo

`public/js/rendimiento.js` reconoce si es una tele, una compu, un celular, una tableta o una consola, mira la placa de video y elige un nivel de imagen para arrancar (Mínima, Fluida, Equilibrada, Alta o Máxima). Después mide cada cuadro mientras se juega: si no llega a 60 por segundo baja primero la resolución y después el nivel; si sobra, sube. Si bajar no ayuda, lo deshace. Lo aprendido queda guardado en ese equipo. Después de cada cambio espera un momento antes de volver a medir, y los tirones sueltos no cuentan.

- En la tele o la compu, el botón del velocímetro (arriba a la derecha) muestra qué detectó y permite fijar la calidad a mano. Para probar: `?calidad=0` a `?calidad=4`.
- Si en una compu el navegador dibuja con el procesador o con el video integrado, el menú avisa y ese mismo panel explica cómo hacer que use la placa buena.
- `public/js/revelado.js` hace el suavizado, el brillo y el color en una sola pasada. Las sombras se rehacen cuadro por medio.
- Mientras un desafío tapa el tablero, el 3D no se dibuja.
- Los niveles bajos usan `fichas-l.glb` y `tablero-m.webp`, que salen de `5_fichas.py` y `2_pintar.mjs` junto con los originales.

## Compilación

`npm install` corre `compilar.js`, que deja en `.listo/` un código más chico, ya comprimido y compatible con navegadores de 2019 en adelante (probado en Chrome 78, 80, 88 y 92; hace falta WebGL 2). Si se cambia algo en `public/`, hay que correr `npm run compilar` o el servidor vuelve a usar los archivos originales, que solo andan en navegadores actuales.

