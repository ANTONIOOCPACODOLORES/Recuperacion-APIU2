// Datos del test "ADN del Jugador" (hoja de grupocodex)
const QUESTIONS = [
  "Disfruto explorar una actividad antes de decidir exactamente qué hacer.",
  "Cuando encuentro un problema difícil, me cuesta dejarlo hasta resolverlo.",
  "Me motiva tener una meta clara que pueda alcanzar.",
  "Disfruto más una actividad cuando puedo compartirla con otras personas.",
  "Me produce satisfacción ayudar a alguien a conseguir algo.",
  "Frecuentemente busco maneras diferentes de hacer las cosas.",
  "Me emociona descubrir posibilidades, lugares, herramientas o información nueva.",
  "Los acertijos y problemas complejos despiertan mi curiosidad.",
  "Me gusta saber cuánto he avanzado y cuánto me falta para alcanzar una meta.",
  "Prefiero actividades en las que puedo interactuar y colaborar con otros.",
  "Si alguien tiene dificultades, normalmente trato de ayudarlo a avanzar.",
  "Me gusta cuestionar las reglas o formas tradicionales de hacer las cosas.",
  "Cuando comienzo algo nuevo, disfruto experimentar sin saber exactamente qué ocurrirá.",
  "Me satisface encontrar una solución que otras personas no habían considerado.",
  "Superar un reto difícil me motiva a buscar inmediatamente el siguiente.",
  "Para mí, las personas con las que participo son una parte importante de la experiencia.",
  "Saber que alguien alcanzó una meta gracias a mi ayuda me resulta gratificante.",
  "Me atraen los retos que permiten romper esquemas y probar algo inesperado."
];

// Preguntas por perfil (números de pregunta, base 1)
const PROFILES = {
  explorador:     { nombre: "Explorador",     motivacion: "Descubrir", preguntas: [1, 7, 13] },
  pensador:       { nombre: "Pensador",       motivacion: "Resolver",  preguntas: [2, 8, 14] },
  triunfador:     { nombre: "Triunfador",     motivacion: "Superarse", preguntas: [3, 9, 15] },
  socializador:   { nombre: "Socializador",   motivacion: "Conectar",  preguntas: [4, 10, 16] },
  filantropo:     { nombre: "Filántropo",     motivacion: "Contribuir",preguntas: [5, 11, 17] },
  revolucionario: { nombre: "Revolucionario", motivacion: "Cambiar",   preguntas: [6, 12, 18] }
};

// 13-15 Muy fuerte | 10-12 Importante | 7-9 Moderada | 3-6 Poco predominante
function nivel(puntaje) {
  if (puntaje >= 13) return "Muy fuerte";
  if (puntaje >= 10) return "Importante";
  if (puntaje >= 7) return "Moderada";
  return "Poco predominante";
}

function calcular(respuestas) {
  const perfiles = Object.entries(PROFILES).map(([id, p]) => {
    const puntaje = p.preguntas.reduce((acc, n) => acc + respuestas[n - 1], 0);
    return { id, nombre: p.nombre, motivacion: p.motivacion, puntaje, maximo: 15, nivel: nivel(puntaje) };
  });
  const max = Math.max(...perfiles.map(p => p.puntaje));
  const dominantes = perfiles.filter(p => p.puntaje === max).map(p => p.id);
  return { perfiles, dominantes };
}

module.exports = { QUESTIONS, PROFILES, calcular };
