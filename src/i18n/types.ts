export type Language = "es" | "en";

export interface ViewerTranslations {
  loading: string;
  loadError: string;
  initializationError: string;
  unknown: string;
  atomDescription: string;
  ironDescription: string;
  ligandDescription: string;
  waterDescription: string;
  aminoAcidDescription: string;
  chainDescription: string;
  closeInformation: string;
  atom: string;
  element: string;
  residue: string;
  chain: string;
  aminoAcids: Record<string, string>;
  betaCarotene: string;
  betaCaroteneDescription: string;
  retinal: string;
  retinalLeft: string;
  retinalRight: string;
  retinalDescription: string;
}

export interface ProteinStructureTranslations {
  title: string;
  subtitle: string;

  primary: string;
  secondary: string;
  tertiary: string;
  quaternary: string;

  previous: string;
  next: string;

  loading: string;
  loadError: string;
  initializationError: string;

  primaryTitle: string;
  primaryDescription: string;

  secondaryTitle: string;
  secondaryDescription: string;
  alphaHelix: string;
  betaSheet: string;
  loops: string;

  tertiaryTitle: string;
  tertiaryDescription: string;

  quaternaryTitle: string;
  quaternaryDescription: string;
  biologicalUnit: string;
  crystalCopies: string;

  chain: string;
  aminoAcids: string;
  atomSelectionHint: string;
}