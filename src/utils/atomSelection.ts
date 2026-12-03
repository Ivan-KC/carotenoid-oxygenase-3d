import type { ViewerTranslations } from "../i18n/types";

export type MoleculeType =
  | "protein"
  | "betaCarotene"
  | "retinalLeft"
  | "retinalRight";

export interface SelectedAtom {
  name: string;
  element: string;
  residue: string;
  residueNumber: number | string;
  chain: string;
  descriptionKey: keyof Pick<
    ViewerTranslations,
    | "atomDescription"
    | "ironDescription"
    | "ligandDescription"
    | "waterDescription"
    | "chainDescription"
    | "betaCaroteneDescription"
    | "retinalDescription"
  >;
  aminoAcidCode?: string;
  color: string;
}

export function getSelectedAtom(
  atom: any,
  t: ViewerTranslations,
  moleculeType: MoleculeType = "protein"
): SelectedAtom | null {
  if (!atom) return null;

  const element = atom.elem || t.unknown;
  const atomResidue = atom.resn || t.unknown;

  let residue = atomResidue;
  let descriptionKey: SelectedAtom["descriptionKey"] =
    "atomDescription";

  let aminoAcidCode: string | undefined;
  let color = "#6595DB";

  if (moleculeType === "betaCarotene") {
    residue = t.betaCarotene;
    descriptionKey = "betaCaroteneDescription";
    color = "#F59E0B";
  } else if (
    moleculeType === "retinalLeft" ||
    moleculeType === "retinalRight"
  ) {
    residue =
      moleculeType === "retinalLeft"
        ? t.retinalLeft
        : t.retinalRight;

    descriptionKey = "retinalDescription";
    color = "#E879F9";
  } else if (element.toUpperCase() === "FE") {
    descriptionKey = "ironDescription";
    color = "#EF4444";
  } else if (atomResidue === "3ON") {
    descriptionKey = "ligandDescription";
    color = "#8E8E8E";
  } else if (atomResidue === "HOH") {
    descriptionKey = "waterDescription";
    color = "#38BDF8";
  } else if (t.aminoAcids[atomResidue]) {
    aminoAcidCode = atomResidue;
    color = "#6595DB";
  } else if (atom.chain) {
    descriptionKey = "chainDescription";
  }

  return {
    name: atom.atom || t.unknown,
    element,
    residue,
    residueNumber: atom.resi ?? "-",
    chain: atom.chain || "-",
    descriptionKey,
    aminoAcidCode,
    color,
  };
}