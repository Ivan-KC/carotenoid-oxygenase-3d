const proteinStructure = {
  title: "Protein structure",
  subtitle: "Levels of structural organization · PDB 2BIW",

  primary: "Primary",
  secondary: "Secondary",
  tertiary: "Tertiary",
  quaternary: "Quaternary",

  previous: "Previous",
  next: "Next",

  loading: "Loading molecular structure...",
  loadError: "Could not load the molecular model.",
  initializationError: "Could not initialize the viewer.",

  primaryTitle: "Primary structure",
  primaryDescription:
    "Represents the linear sequence of amino acids linked by peptide bonds. The order of these amino acids determines the protein's folding possibilities.",

  secondaryTitle: "Secondary structure",
  secondaryDescription:
    "Describes local organizations of the polypeptide chain, mainly alpha helices and beta sheets, stabilized by hydrogen bonds in the peptide backbone.",
  alphaHelix: "Alpha helices",
  betaSheet: "Beta sheets",
  loops: "Loops and connections",

  tertiaryTitle: "Tertiary structure",
  tertiaryDescription:
    "Describes the complete three-dimensional folding of a polypeptide chain. The carotenoid oxygenase presents a seven-bladed beta-propeller fold.",

  quaternaryTitle: "Quaternary structure",
  quaternaryDescription:
    "Describes the spatial association between different polypeptide chains. The 2BIW crystal contains four copies (A–D), but each reported biological assembly is monomeric.",
  biologicalUnit: "Biological unit: monomer",
  crystalCopies: "Crystallographic copies: 4",

  chain: "Chain",
  aminoAcids: "amino acids",
  atomSelectionHint: "Select an atom to inspect its information.",
} as const;

export default proteinStructure;