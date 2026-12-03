const simulation = {
  title: "Simulación del beta-caroteno",
  description:
    "Visualizá cómo el beta-caroteno ingresa en el sitio activo de la oxigenasa de carotenoides.",

  progress: "Ingreso del beta-caroteno",
  outside: "Exterior de la proteína",
  activeSite: "Sitio activo",

  startReaction: "Iniciar reacción",
  reactionLocked:
    "Introducí el beta-caroteno completamente para desbloquear la reacción.",
  reactionReady:
    "El beta-caroteno llegó al sitio activo. Ya podés iniciar la reacción.",
  reactionRunning: "La reacción está en curso...",
  simulationCompleted: "La reacción terminó. Se formaron dos moléculas de retinal.",
  resetSimulation: "Reiniciar simulación",

  resultModal: {
    title: "¡Se formó retinal!",
    badge: "Reacción completada",

    whatHappenedTitle: "¿Qué acabamos de observar?",
    whatHappenedDescription:
      "El hierro ferroso (Fe²⁺) del centro activo participó en la activación del oxígeno molecular (O₂), permitiendo la reacción de oxidación del beta-caroteno. La enzima realizó una ruptura central en el enlace 15,15′ de la molécula, dando lugar a dos moléculas de retinal.",

    whatIsRetinalTitle: "¿Qué es el retinal?",
    whatIsRetinalDescription:
      "El retinal es un retinoide y una forma de vitamina A. Participa en procesos biológicos esenciales, especialmente en el funcionamiento del sistema visual. Aunque esta proteína no se encuentra en el cuerpo humano, contamos con una enzima llamada BCO1 que realiza una reacción similar: transforma el beta-caroteno en retinal.",

    humanUsesTitle: "¿Qué funciones cumple en los seres humanos?",

    visionTitle: "Visión",
    visionDescription:
      "El retinal participa en el ciclo visual y permite que los fotorreceptores de la retina respondan a la luz.",

    developmentTitle: "Desarrollo celular",
    developmentDescription:
      "Sus derivados participan en la regulación de la expresión génica, el crecimiento y la diferenciación celular.",

    tissuesTitle: "Mantenimiento de tejidos",
    tissuesDescription:
      "Los retinoides contribuyen al mantenimiento y funcionamiento normal de distintos tejidos y mucosas.",

    retinolNote:
      "El retinal puede transformarse en retinol mediante una reacción de reducción. El retinol es otra forma de vitamina A, importante para su transporte y almacenamiento.",

    close: "Entendido",
  },
};

export default simulation;