const proteinStructure = {
  title: "Estructura de las proteínas",
  subtitle: "Niveles de organización estructural · PDB 2BIW",

  primary: "Primaria",
  secondary: "Secundaria",
  tertiary: "Terciaria",
  quaternary: "Cuaternaria",

  previous: "Anterior",
  next: "Siguiente",

  loading: "Cargando estructura molecular...",
  loadError: "No se pudo cargar el modelo molecular.",
  initializationError: "No se pudo inicializar el visor.",

  primaryTitle: "Estructura primaria",
  primaryDescription:
    "Representa la secuencia lineal de aminoácidos unidos mediante enlaces peptídicos. El orden de estos aminoácidos determina las posibilidades de plegamiento de la proteína.",

  secondaryTitle: "Estructura secundaria",
  secondaryDescription:
    "Describe las organizaciones locales de la cadena polipeptídica, principalmente hélices alfa y láminas beta, estabilizadas mediante puentes de hidrógeno del esqueleto peptídico.",
  alphaHelix: "Hélices alfa",
  betaSheet: "Láminas beta",
  loops: "Loops y conexiones",

  tertiaryTitle: "Estructura terciaria",
  tertiaryDescription:
    "Describe el plegamiento tridimensional completo de una cadena polipeptídica. La oxigenasa de carotenoides presenta una organización tipo beta-propeller de siete aspas.",

  quaternaryTitle: "Estructura cuaternaria",
  quaternaryDescription:
    "Describe la asociación espacial entre distintas cadenas polipeptídicas. El cristal de 2BIW contiene cuatro copias (A–D), pero cada ensamblaje biológico informado es monomérico.",
  biologicalUnit: "Unidad biológica: monómero",
  crystalCopies: "Copias cristalográficas: 4",

  chain: "Cadena",
  aminoAcids: "aminoácidos",
  atomSelectionHint: "Seleccioná un átomo para consultar su información.",
} as const;

export default proteinStructure;