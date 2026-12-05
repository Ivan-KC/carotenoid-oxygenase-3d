import { useEffect, useRef, useState } from "react";
import * as $3Dmol from "3dmol";

import type {
  ViewerTranslations,
  ProteinStructureTranslations,
} from "../i18n/types";

import AtomInfoPanel from "./AtomInfoPanel";
import {
  getSelectedAtom,
  type SelectedAtom,
} from "../utils/atomSelection";

import "../styles/protein-structure/information.css";
import "../styles/protein-structure/layout.css";
import "../styles/protein-structure/responsive.css";
import "../styles/protein-structure/stages.css";

export type ProteinStructureStage =
  | "primary"
  | "secondary"
  | "tertiary"
  | "quaternary";

interface ProteinStructureViewerProps {
  stage: ProteinStructureStage;
  translations: ViewerTranslations;
  pageTranslations: ProteinStructureTranslations;
}

type Viewer = ReturnType<typeof $3Dmol.createViewer>;
type MolecularModel = ReturnType<Viewer["addModel"]>;

interface ResidueRange {
  chain: string;
  start: number;
  end: number;
}

const AMINO_ACIDS: Record<string, string> = {
  ALA: "A",
  ARG: "R",
  ASN: "N",
  ASP: "D",
  CYS: "C",
  GLN: "Q",
  GLU: "E",
  GLY: "G",
  HIS: "H",
  ILE: "I",
  LEU: "L",
  LYS: "K",
  MET: "M",
  PHE: "F",
  PRO: "P",
  SER: "S",
  THR: "T",
  TRP: "W",
  TYR: "Y",
  VAL: "V",
};

const CHAIN_COLORS: Record<string, string> = {
  A: "#6595DB",
  B: "#E879F9",
  C: "#10B981",
  D: "#F59E0B",
};

function extractSequence(pdbData: string): string {
  const sequenceRecords = pdbData
    .split(/\r?\n/)
    .filter((line) => line.startsWith("SEQRES") && line[11] === "A");

  if (sequenceRecords.length > 0) {
    return sequenceRecords
      .map((line) => line.slice(19).trim().split(/\s+/))
      .flat()
      .map((residue) => AMINO_ACIDS[residue] ?? "X")
      .join("");
  }

  return "";
}

function extractSecondaryRanges(
  pdbData: string,
  recordType: "HELIX" | "SHEET",
): ResidueRange[] {
  return pdbData
    .split(/\r?\n/)
    .filter((line) => line.startsWith(recordType))
    .map((line) => {
      if (recordType === "HELIX") {
        return {
          chain: line[19],
          start: Number(line.slice(21, 25).trim()),
          end: Number(line.slice(33, 37).trim()),
        };
      }

      return {
        chain: line[21],
        start: Number(line.slice(22, 26).trim()),
        end: Number(line.slice(33, 37).trim()),
      };
    })
    .filter(
      (range) =>
        range.chain === "A" &&
        Number.isFinite(range.start) &&
        Number.isFinite(range.end),
    );
}


function applyStageStyles(
  model: MolecularModel,
  stage: ProteinStructureStage,
  helices: ResidueRange[],
  sheets: ResidueRange[],
) {
  // Primero limpiamos todos los estilos anteriores.
  model.setStyle({}, {});

  // Estructura primaria: modelo 3D oculto.
  if (stage === "primary") {
    return;
  }

  // Estructura secundaria.
  if (stage === "secondary") {
    model.setStyle(
      { chain: "A" },
      {
        cartoon: {
          color: "#F59E0B",
          opacity: 1,
        },
      },
    );

    helices.forEach((range) => {
      model.setStyle(
        {
          chain: range.chain,
          resi: `${range.start}-${range.end}`,
        },
        {
          cartoon: {
            color: "#6595DB",
            opacity: 1,
          },
        },
        true,
      );
    });

    sheets.forEach((range) => {
      model.setStyle(
        {
          chain: range.chain,
          resi: `${range.start}-${range.end}`,
        },
        {
          cartoon: {
            color: "#10B981",
            opacity: 1,
          },
        },
        true,
      );
    });
  }

  // Estructura terciaria.
  if (stage === "tertiary") {
    model.setStyle(
      { chain: "A" },
      {
        cartoon: {
          color: "#6595DB",
          opacity: 1,
        },
      },
    );
  }

  // Estructura cuaternaria: cuatro copias cristalográficas.
  if (stage === "quaternary") {
    Object.entries(CHAIN_COLORS).forEach(([chain, color]) => {
      model.setStyle(
        { chain },
        {
          cartoon: {
            color,
            opacity: 1,
          },
        },
      );
    });
  }

  // Hierro del centro activo.
  const chains =
    stage === "quaternary"
      ? ["A", "B", "C", "D"]
      : ["A"];

  chains.forEach((chain) => {
    model.setStyle(
      { chain, elem: "Fe" },
      {
        sphere: {
          color: "#EF4444",
          radius: 0.9,
        },
      },
      true,
    );
  });
}

function ProteinStructureViewer({
  stage,
  translations: t,
  pageTranslations: pt,
}: ProteinStructureViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const translationsRef = useRef(t);
  translationsRef.current = t;

  const viewerRef = useRef<Viewer | null>(null);
  const proteinModelRef = useRef<MolecularModel | null>(null);

  const helicesRef = useRef<ResidueRange[]>([]);
  const sheetsRef = useRef<ResidueRange[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAtom, setSelectedAtom] =
    useState<SelectedAtom | null>(null);

  const [sequence, setSequence] = useState("");

  // Inicialización y carga del modelo.
  useEffect(() => {
    let active = true;
    let resizeObserver: ResizeObserver | null = null;

    function updateBackground() {
      const viewer = viewerRef.current;
      if (!viewer) return;

      const backgroundColor = getComputedStyle(
        document.documentElement,
      ).getPropertyValue("--bg-primary").trim();

      if (backgroundColor) {
        viewer.setBackgroundColor(backgroundColor, 1);
        viewer.render();
      }
    }

    const themeObserver = new MutationObserver(updateBackground);

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
      subtree: true,
    });

    const systemTheme = window.matchMedia(
      "(prefers-color-scheme: dark)",
    );

    systemTheme.addEventListener("change", updateBackground);

    async function initializeViewer() {
      if (!containerRef.current) return;

      try {
        const backgroundColor = getComputedStyle(
          document.documentElement,
        ).getPropertyValue("--bg-primary").trim();

        const viewer = $3Dmol.createViewer(
          containerRef.current,
          {
            backgroundColor: backgroundColor || "#FCFCFC",
          },
        );

        viewerRef.current = viewer;

        resizeObserver = new ResizeObserver(() => {
          if (!active) return;

          viewer.resize();
          viewer.render();
        });

        resizeObserver.observe(containerRef.current);

        const response = await fetch(
          `${import.meta.env.BASE_URL}models/2BIW_clean.pdb`,
        );

        if (!response.ok) {
          throw new Error(pt.loadError);
        }

        const pdbData = await response.text();

        if (!active) return;

        const model = viewer.addModel(pdbData, "pdb");

        proteinModelRef.current = model;

        setSequence(extractSequence(pdbData));

        helicesRef.current = extractSecondaryRanges(
          pdbData,
          "HELIX",
        );

        sheetsRef.current = extractSecondaryRanges(
          pdbData,
          "SHEET",
        );

        viewer.setClickable(
          {},
          true,
          (atom: any) => {
            const selected = getSelectedAtom(
              atom,
              translationsRef.current,
            );

            if (selected) {
              setSelectedAtom(selected);
            }
          },
        );

        viewer.zoomTo({ chain: "A" });
        viewer.render();

        updateBackground();

        if (active) {
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : pt.initializationError,
          );

          setLoading(false);
        }
      }
    }

    initializeViewer();

    return () => {
      active = false;

      resizeObserver?.disconnect();
      themeObserver.disconnect();

      systemTheme.removeEventListener(
        "change",
        updateBackground,
      );

      if (viewerRef.current) {
        viewerRef.current.clear();
        viewerRef.current = null;
        proteinModelRef.current = null;
      }
    };
  }, []);

  // Cambios de representación según el nivel estructural.
  useEffect(() => {
    const viewer = viewerRef.current;
    const model = proteinModelRef.current;

    if (loading || !viewer || !model) return;

    applyStageStyles(
      model,
      stage,
      helicesRef.current,
      sheetsRef.current,
    );

    viewer.render();
  }, [stage, loading]);

  const sequenceRows = sequence.match(/.{1,50}/g) ?? [];

  return (
    <div className="protein-structure-viewer">
      <div className="protein-structure-canvas">
        <div
          ref={containerRef}
          className="molecular-canvas"
        />
      </div>

      {loading && (
        <div className="viewer-message">
          {pt.loading}
        </div>
      )}

      {error && (
        <div className="viewer-message error">
          {error}
        </div>
      )}

      {stage === "primary" && !loading && !error && (
        <div className="protein-sequence-panel">
          <h3>{pt.primaryTitle}</h3>

          <p>
            {pt.chain} A · {sequence.length} {pt.aminoAcids}
          </p>

          <div className="protein-sequence">
            {sequenceRows.map((row, index) => (
              <div
                className="protein-sequence-row"
                key={index}
              >
                <span>{index * 50 + 1}</span>
                <code>{row}</code>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedAtom && (
        <AtomInfoPanel
          selectedAtom={selectedAtom}
          translations={t}
          onClose={() => setSelectedAtom(null)}
        />
      )}
    </div>
  );
}

export default ProteinStructureViewer;