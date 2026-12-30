import { C } from './iconos.js';
// Qué hay en cada casilla. grupo: desafio | castigo | premio
export const TIPOS = {
  salida:   { n:'La Fila de la Boletería', g:'premio', col:C.azul, d:'Acá arranca todo. Nadie se cuela (todavía).' },
  foto:     { n:'El Fotograma Miope', g:'desafio', col:C.azul, d:'Un minuto al azar de una peli al azar, y encima sin lentes. ¿Cuál es?', c:'Ves un momento al azar de una peli como si te faltaran los lentes: todo difuminado. Guiate por los colores, las formas y el movimiento. Tenés 3 intentos.' },
  musica:   { n:'Musicalizador Trucho', g:'desafio', col:C.mostaza, d:'Escena muda, canción a elección. Si la sala se ríe, ganás.', c:'Sale una escena muda. Elegí una canción en tu celular y en qué segundo entra. Se estrena en la tele y los demás votan si dio risa.' },
  doblaje:  { n:'Doblaje de Dudosa Calidad', g:'desafio', col:C.chicle, d:'Le sacamos el audio a una escena famosa. Grabá las voces vos.', c:'Sale una escena famosa sin sonido. Grabá los diálogos con tu celular, comparen con la original y los demás votan si se parece.' },
  oreja:    { n:'Oreja de Tísico', g:'desafio', col:C.menta, d:'Diez segundos de música. Decí de qué peli o serie es.', c:'Suenan 10 segundos de una banda sonora. Decí de qué peli o serie es. Después se revela en pantalla.' },
  foley:    { n:'Efectos Especiales de Dos Pesos', g:'desafio', col:C.tomate, d:'Hacé el sonido de la escena con lo que haya en la mesa.', c:'Tu celular te muestra una escena en secreto. Hacé sus ruidos con vasos, llaves o la boca, y ganás si la mayoría la reconoce.' },
  cinco:    { n:'Cinco de Memoria, Cero Vergüenza', g:'desafio', col:C.menta, d:'Cinco títulos de este actor o actriz en 30 segundos.', c:'Tenés 30 segundos para decir en voz alta 5 títulos de ese actor o actriz. Otro jugador cuenta las correctas.' },
  tia:      { n:'Contada por tu Tía', g:'desafio', col:C.mostaza, d:'Tu tía vio la peli. Más o menos. ¿Cuál era?', c:'La tele muestra una trama pésimamente resumida. Adiviná qué peli o serie es.' },
  emoji:    { n:'Jeroglífico Millennial', g:'desafio', col:C.azul, d:'Una peli contada en emojis. Descifrala.', c:'La tele muestra una peli contada en emojis. Adiviná cuál es.' },
  mimica:   { n:'Mimo sin Presupuesto', g:'desafio', col:C.tomate, d:'Actuala sin hablar. Que la adivinen los demás.', c:'Te toca una peli en secreto. Actuala sin hablar: si alguien la escribe en su celular, ganan los dos.' },
  traductor:{ n:'El Traductor Borracho', g:'desafio', col:C.menta, d:'Así la titularon en castellano. ¿Cuál es la original?', c:'Sale el título que le pusieron en castellano. Elegí el original entre cuatro.' },
  duelo:    { n:'Piña por la Última Butaca', g:'desafio', col:'#5a34d6', d:'Elegís rival. Cuando se cierra la claqueta, gana el primero que toca.', c:'Elegís a un rival. Cuando se cierra la claqueta, gana el primero que toca el celular. Si te adelantás, perdés.' },
  orden:    { n:'Cronología de Videoclub', g:'desafio', col:C.chicle, d:'Ordená cuatro pelis de la más vieja a la más nueva.', c:'Te tocan cuatro pelis. Ordenalas de la más vieja a la más nueva.' },
  spoiler:  { n:'Te Spoilearon el Final', g:'castigo', col:'#5a34d6', d:'Tirá el dado: retrocedés lo que salga.', c:'Tirás el dado y retrocedés lo que salga.' },
  tanda:    { n:'Tanda Publicitaria', g:'castigo', col:'#5a34d6', d:'Volvemos en 20 minutos. Perdés el próximo turno.', c:'Perdés tu próximo turno.' },
  reboot:   { n:'Reboot que Nadie Pidió', g:'castigo', col:'#5a34d6', d:'Cambiás de lugar con quien viene justo detrás.', c:'Cambiás de lugar con el jugador que viene justo detrás.' },
  sombrero: { n:'Se Sentó Uno con Sombrero', g:'castigo', col:C.chicle, d:'No ves nada: tu próxima tirada vale la mitad.', c:'Tu próxima tirada vale la mitad.' },
  prenda:   { n:'Actor de Método', g:'castigo', col:C.tomate, d:'Te toca un personaje hasta tu próximo turno. Si te salís, te gritan ¡corten!', c:'Hablás o actuás como un personaje hasta tu próximo turno. Si te salís, los demás tocan ¡CORTEN! y retrocedés 1.' },
  critico:  { n:'Crítico Amargado', g:'castigo', col:C.azul, d:'Media estrella. Te saca todos los pops.', c:'Perdés todos tus pops.' },
  pop:      { n:'Pop con Manteca Ajeno', g:'premio', col:C.mostaza, d:'Te llevás 2 pops que alguien dejó en la sala.', c:'Ganás 2 pops.' },
  alfombra: { n:'Alfombra Roja (es una Toalla)', g:'premio', col:C.azul, d:'Avanzás 3 casilleros saludando.', c:'Avanzás 3 casilleros.' },
  doble:    { n:'Función Doble', g:'premio', col:C.tomate, d:'Tirás de nuevo. Sin culpa.', c:'Tirás el dado de nuevo.' },
  riesgo:   { n:'El Doble de Riesgo Faltó', g:'premio', col:'#5a34d6', d:'¿Vas vos? Par: +6. Impar: −4. O te bajás y avanzás 1.', c:'Tirás un dado: si sale par avanzás 6, si sale impar retrocedés 4. O no te animás y avanzás 1.' },
  colado:   { n:'Dos Nenes en un Sobretodo', g:'premio', col:C.menta, d:'Te colás: cambiás de lugar con quien va justo adelante.', c:'Cambiás de lugar con el jugador que va justo adelante.' },
};
export const TABLERO = ['salida',
  'foto','tia','emoji','musica','pop','oreja','spoiler','cinco','doblaje','traductor','duelo','alfombra',
  'foley','tanda','foto','mimica','orden','musica','prenda','oreja','doble','tia','doblaje','sombrero',
  'cinco','emoji','colado','foley','foto','reboot','musica','traductor','riesgo','oreja','critico','mimica',
  'doblaje','duelo','spoiler','foto','pop','cinco','tia','tanda','orden','riesgo','musica','spoiler'];
export const META = TABLERO.length; // el centro
