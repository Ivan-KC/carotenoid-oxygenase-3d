import { useEffect, useRef, useState } from "react";
import type { ViewerTranslations } from "../../i18n/types";
import AtomInfoPanel from "../AtomInfoPanel";
import { getSelectedAtom, type SelectedAtom, type MoleculeType } from "../../utils/atomSelection";
import type { ReactionStage } from "./ReactionAnimation";
import * as $3Dmol from "3dmol";

import "../../styles/viewer.css";
import "../../styles/carotene-simulation.css";

interface CaroteneViewerProps {
  progress: number;
  reactionStage: ReactionStage;
  translations: ViewerTranslations;
}

type Viewer = ReturnType<typeof $3Dmol.createViewer>;
type MolecularModel = ReturnType<Viewer["addModel"]>;

interface Coordinates {
  x: number;
  y: number;
  z: number;
}

// Posición de referencia basada en la candidata A.
const BASE_POSITION = {
  x: 18.334,
  y: -5.411,
  z: 88.168,
};

const CAROTENE_STYLE = {
  stick: {
    colorscheme: "Jmol",
    radius: 0.18,
  },
};

const PRODUCT_STYLE = {
  stick: {
    colorscheme: "Jmol",
    radius: 0.18,
  },
};

const ANIMATION_DURATION = 1600;
const SEPARATION_DISTANCE = 1.38;

function setModelVisibility(
  model: MolecularModel,
  visible: boolean,
  style: typeof CAROTENE_STYLE,
) {
  model.setStyle({}, visible ? style : {});
}

function applyMolecularTransform(
  model: MolecularModel,
  originalCoordinates: Coordinates[],
  progress: number,
  offsetX = 0,
  style: typeof CAROTENE_STYLE = PRODUCT_STYLE,
) {
  const startX = -20;
  const endX = 4.5;

  const transform = {
    x: startX + (progress / 100) * (endX - startX),
    y: 1.2,
    z: 0.8,
    rotationX: -55,
    rotationY: 0,
    rotationZ: 2,
  };

  const rx = (transform.rotationX * Math.PI) / 180;
  const ry = (transform.rotationY * Math.PI) / 180;
  const rz = (transform.rotationZ * Math.PI) / 180;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);

  const atoms = model.selectedAtoms({});

  atoms.forEach((atom, index) => {
    const original = originalCoordinates[index];

    let x = original.x;
    let y = original.y;
    let z = original.z;

    // Rotación X.
    const x1 = x;
    const y1 = y * cosX - z * sinX;
    const z1 = y * sinX + z * cosX;

    // Rotación Y.
    const x2 = x1 * cosY + z1 * sinY;
    const y2 = y1;
    const z2 = -x1 * sinY + z1 * cosY;

    // Rotación Z.
    x = x2 * cosZ - y2 * sinZ;
    y = x2 * sinZ + y2 * cosZ;
    z = z2;

    // Desplazamiento longitudinal de los productos.
    x += offsetX * cosZ;
    y += offsetX * sinZ;

    // Posición final.
    atom.x = x + BASE_POSITION.x + transform.x;
    atom.y = y + BASE_POSITION.y + transform.y;
    atom.z = z + BASE_POSITION.z + transform.z;
  });

  const synchronized = model.syncAtomPositions();

  if (!synchronized) {
    // Si 3Dmol.js no puede actualizar la geometría existente,
    // reconstruimos el modelo con las nuevas coordenadas.
    model.setStyle({}, style);
  }
}

function getOriginalCoordinates(model: MolecularModel): Coordinates[] {
  const atoms = model.selectedAtoms({});

  if (
    atoms.some(
      (atom) =>
        atom.x === undefined ||
        atom.y === undefined ||
        atom.z === undefined
    )
  ) {
    throw new Error("Una estructura molecular contiene coordenadas incompletas.");
  }

  return atoms.map((atom) => ({
    x: atom.x!,
    y: atom.y!,
    z: atom.z!,
  }));
}

function tagModelAtoms(
  model: MolecularModel,
  moleculeType: MoleculeType
) {
  model.selectedAtoms({}).forEach((atom: any) => {
    atom.moleculeType = moleculeType;
  });
}

function CaroteneViewer({
  progress,
  reactionStage,
  translations: t,
}: CaroteneViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const translationsRef = useRef(t);
  translationsRef.current = t;

  const viewerRef = useRef<Viewer | null>(null);

  const proteinModelRef = useRef<MolecularModel | null>(null);
  const caroteneModelRef = useRef<MolecularModel | null>(null);
  const retinalLeftModelRef = useRef<MolecularModel | null>(null);
  const retinalRightModelRef = useRef<MolecularModel | null>(null);

  const caroteneCoordinatesRef = useRef<Coordinates[]>([]);
  const retinalLeftCoordinatesRef = useRef<Coordinates[]>([]);
  const retinalRightCoordinatesRef = useRef<Coordinates[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAtom, setSelectedAtom] =
    useState<SelectedAtom | null>(null);

  // Controla la posición y visibilidad de las moléculas.
  useEffect(() => {
    const viewer = viewerRef.current;
    const caroteneModel = caroteneModelRef.current;
    const retinalLeftModel = retinalLeftModelRef.current;
    const retinalRightModel = retinalRightModelRef.current;

    const caroteneCoordinates = caroteneCoordinatesRef.current;
    const retinalLeftCoordinates = retinalLeftCoordinatesRef.current;
    const retinalRightCoordinates = retinalRightCoordinatesRef.current;

    if (
      loading ||
      !viewer ||
      !caroteneModel ||
      !retinalLeftModel ||
      !retinalRightModel ||
      !caroteneCoordinates.length ||
      !retinalLeftCoordinates.length ||
      !retinalRightCoordinates.length
    ) {
      return;
    }

    const currentViewer = viewer;
    const currentCaroteneModel = caroteneModel;
    const currentRetinalLeftModel = retinalLeftModel;
    const currentRetinalRightModel = retinalRightModel;

    let animationFrame: number | null = null;

    function updateProducts(separation: number) {
      applyMolecularTransform(
        currentRetinalLeftModel,
        retinalLeftCoordinates,
        progress,
        -separation,
      );

      applyMolecularTransform(
        currentRetinalRightModel,
        retinalRightCoordinates,
        progress,
        separation,
      );

      currentViewer.render();
    }

    // Antes de la escisión: beta-caroteno visible.
    if (
      reactionStage === "idle" ||
      reactionStage === "preparing"
    ) {
      setModelVisibility(currentCaroteneModel, true, CAROTENE_STYLE);
      setModelVisibility(currentRetinalLeftModel, false, PRODUCT_STYLE);
      setModelVisibility(currentRetinalRightModel, false, PRODUCT_STYLE);

      applyMolecularTransform(
        currentCaroteneModel,
        caroteneCoordinates,
        progress,
        0,
        CAROTENE_STYLE,
      );

      currentViewer.render();
    }

    // Escisión: aparecen los dos productos en su posición original.
    if (reactionStage === "cleavage") {
      setModelVisibility(currentCaroteneModel, false, CAROTENE_STYLE);
      setModelVisibility(currentRetinalLeftModel, true, PRODUCT_STYLE);
      setModelVisibility(currentRetinalRightModel, true, PRODUCT_STYLE);

      updateProducts(0);
    }

    // Separación progresiva de los dos retinales.
    if (reactionStage === "separating") {
      setModelVisibility(currentCaroteneModel, false, CAROTENE_STYLE);
      setModelVisibility(currentRetinalLeftModel, true, PRODUCT_STYLE);
      setModelVisibility(currentRetinalRightModel, true, PRODUCT_STYLE);

      const startTime = performance.now();

      function animateSeparation(currentTime: number) {
        const elapsed = currentTime - startTime;

        const rawProgress = Math.min(
          elapsed / ANIMATION_DURATION,
          1,
        );

        // Suavizado ease-in-out.
        const easedProgress =
          rawProgress * rawProgress * (3 - 2 * rawProgress);

        const separation = SEPARATION_DISTANCE * easedProgress;

        updateProducts(separation);

        if (rawProgress < 1) {
          animationFrame = window.requestAnimationFrame(
            animateSeparation,
          );
        }
      }

      animationFrame = window.requestAnimationFrame(
        animateSeparation,
      );
    }

    // Estado final: productos separados y visibles.
    if (reactionStage === "completed") {
      setModelVisibility(currentCaroteneModel, false, CAROTENE_STYLE);
      setModelVisibility(currentRetinalLeftModel, true, PRODUCT_STYLE);
      setModelVisibility(currentRetinalRightModel, true, PRODUCT_STYLE);

      updateProducts(SEPARATION_DISTANCE);
    }

    return () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [progress, reactionStage, loading]);

  // Inicialización del visor y carga de estructuras.
  useEffect(() => {
    let active = true;
    let resizeObserver: ResizeObserver | null = null;

    function updateBackground() {
      const viewer = viewerRef.current;
      if (!viewer) return;

      const backgroundColor = getComputedStyle(
        document.documentElement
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
      "(prefers-color-scheme: dark)"
    );

    systemTheme.addEventListener("change", updateBackground);

    async function initializeViewer() {
      if (!containerRef.current) return;

      try {
        const backgroundColor = getComputedStyle(
          document.documentElement
        ).getPropertyValue("--bg-primary").trim();

        const viewer = $3Dmol.createViewer(
          containerRef.current,
          {
            backgroundColor: backgroundColor || "#FCFCFC",
          }
        );

        viewerRef.current = viewer;

        resizeObserver = new ResizeObserver(() => {
          if (!active) return;

          viewer.resize();
          viewer.render();
        });

        resizeObserver.observe(containerRef.current);

        const modelPaths = [
          "models/2BIW_clean.pdb",
          "models/beta-carotene.sdf",
          "models/retinal-left.sdf",
          "models/retinal-right.sdf",
        ];

        const responses = await Promise.all(
          modelPaths.map((path) =>
            fetch(`${import.meta.env.BASE_URL}${path}`)
          )
        );

        if (responses.some((response) => !response.ok)) {
          throw new Error(
            "No se pudieron cargar las estructuras moleculares."
          );
        }

        const [
          proteinData,
          caroteneData,
          retinalLeftData,
          retinalRightData,
        ] = await Promise.all(
          responses.map((response) => response.text())
        );

        if (!active) return;

        // Modelo de la proteína.
        const proteinModel = viewer.addModel(proteinData, "pdb");

        proteinModelRef.current = proteinModel;

        proteinModel.setStyle(
          { chain: "A" },
          {
            cartoon: {
              color: "#6595DB",
              opacity: 1,
            },
          }
        );

        // Hierro del centro activo.
        proteinModel.setStyle(
          { chain: "A", elem: "Fe" },
          {
            sphere: {
              color: "#EF4444",
              radius: 0.9,
            },
          },
          true
        );

        // Agua (HOH).
        proteinModel.setStyle(
          { chain: "A", resn: "HOH" },
          {
            sphere: {
              color: "#38BDF8",
              radius: 0.35,
            },
          },
          true
        );

        // Beta-caroteno original.
        const caroteneModel = viewer.addModel(caroteneData, "sdf");

        caroteneModelRef.current = caroteneModel;
        caroteneModel.setStyle({}, CAROTENE_STYLE);

        caroteneCoordinatesRef.current =
          getOriginalCoordinates(caroteneModel);

        // Primer retinal.
        const retinalLeftModel = viewer.addModel(
          retinalLeftData,
          "sdf"
        );

        retinalLeftModelRef.current = retinalLeftModel;
        retinalLeftModel.setStyle({}, PRODUCT_STYLE);

        retinalLeftCoordinatesRef.current =
          getOriginalCoordinates(retinalLeftModel);

        // Segundo retinal.
        const retinalRightModel = viewer.addModel(
          retinalRightData,
          "sdf"
        );

        retinalRightModelRef.current = retinalRightModel;
        retinalRightModel.setStyle({}, PRODUCT_STYLE);

        retinalRightCoordinatesRef.current =
          getOriginalCoordinates(retinalRightModel);

        // Identificamos los átomos según su molécula de origen.
        tagModelAtoms(proteinModel, "protein");
        tagModelAtoms(caroteneModel, "betaCarotene");
        tagModelAtoms(retinalLeftModel, "retinalLeft");
        tagModelAtoms(retinalRightModel, "retinalRight");

        // Los productos permanecen ocultos hasta la escisión.
        setModelVisibility(retinalLeftModel, false, PRODUCT_STYLE);
        setModelVisibility(retinalRightModel, false, PRODUCT_STYLE);
        
        // Selección interactiva de átomos.
        viewer.setClickable(
          {},
          true,
          (atom: any) => {
            const moleculeType: MoleculeType =
              atom.moleculeType ?? "protein";

            const selected = getSelectedAtom(
              atom,
              translationsRef.current,
              moleculeType
            );

            if (selected) {
              setSelectedAtom(selected);
            }
          }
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
              : "Error al inicializar el visor."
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

      systemTheme.removeEventListener("change", updateBackground);

      if (viewerRef.current) {
        viewerRef.current.clear();
        viewerRef.current = null;

        proteinModelRef.current = null;
        caroteneModelRef.current = null;
        retinalLeftModelRef.current = null;
        retinalRightModelRef.current = null;

        caroteneCoordinatesRef.current = [];
        retinalLeftCoordinatesRef.current = [];
        retinalRightCoordinatesRef.current = [];
      }
    };
  }, []);

  return (
    <div className="carotene-viewer">
      <div className="carotene-viewer-canvas">
        <div
          ref={containerRef}
          className="molecular-canvas"
        />
      </div>

      {loading && (
        <div className="viewer-message">
          Cargando estructuras moleculares...
        </div>
      )}

      {error && (
        <div className="viewer-message error">
          {error}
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

export default CaroteneViewer;