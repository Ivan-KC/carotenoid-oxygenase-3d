import { useEffect, useRef, useState } from "react";
import type { ViewerTranslations } from "../i18n/types";
import AtomInfoPanel from "./AtomInfoPanel";
import { getSelectedAtom, type SelectedAtom } from "../utils/atomSelection";
import * as $3Dmol from "3dmol";
import "../styles/molecular-viewer/molecular-container.css";
import "../styles/molecular-viewer/viewer-message.css";
import "../styles/molecular-viewer/atom-info.css";

interface MolecularViewerProps {
  translations: ViewerTranslations;
}

function MolecularViewer({ translations: t }: MolecularViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ReturnType<
    typeof $3Dmol.createViewer
  > | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAtom, setSelectedAtom] =
    useState<SelectedAtom | null>(null);

    useEffect(() => {
    let active = true;

    let resizeObserver: ResizeObserver | null = null;

    function updateViewerBackground() {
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

    // Observa cambios en el tema de la aplicación.
    const themeObserver = new MutationObserver(() => {
      updateViewerBackground();
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
      subtree: true,
    });

    // Detecta cambios en el tema del sistema operativo.
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    function handleSystemThemeChange() {
      updateViewerBackground();
    }

    systemTheme.addEventListener("change", handleSystemThemeChange);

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
        updateViewerBackground();

        // Observa cambios en el tamaño del contenedor.
        resizeObserver = new ResizeObserver(() => {
          if (!active) return;

          viewer.resize();
          viewer.render();
        });

        resizeObserver.observe(containerRef.current);

        const response = await fetch(
          `${import.meta.env.BASE_URL}models/2BIW.pdb`
        );

        if (!response.ok) {
          throw new Error(t.loadError);
        }

        const pdbData = await response.text();

        if (!active) return;

        viewer.addModel(pdbData, "pdb");

        // Cadena A de la proteína.
        viewer.setStyle(
          { chain: "A" },
          {
            cartoon: {
              color: "#6595DB",
              opacity: 1,
            },
          }
        );

        // Hierro del centro activo.
        viewer.setStyle(
          { chain: "A", elem: "Fe" },
          {
            sphere: {
              color: "#EF4444",
              radius: 0.9,
            },
          }
        );

        // Ligando 3ON.
        viewer.setStyle(
          { chain: "A", resn: "3ON" },
          {
            stick: {
              colorscheme: "Jmol",
              radius: 0.22,
            },
          }
        );

        // Agua (HOH).
        viewer.setStyle(
          { chain: "A", resn: "HOH" },
          {
            sphere: {
              color: "#38BDF8",
              radius: 0.35,
            },
          }
        );

        // Selección interactiva de átomos.
        viewer.setClickable(
          {},
          true,
          (atom: any) => {
            const selected = getSelectedAtom(atom, t);

            if (selected) {
              setSelectedAtom(selected);
            }
          }
        );

        viewer.zoomTo({ chain: "A" });
        viewer.render();

        if (active) {
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : t.initializationError
          );
          setLoading(false);
        }
      }
    }

    initializeViewer();

    return () => {
      active = false;

      // Desconectamos ambos observers.
      resizeObserver?.disconnect();
      themeObserver.disconnect();

      systemTheme.removeEventListener(
        "change",
        handleSystemThemeChange
      );

      if (viewerRef.current) {
        viewerRef.current.clear();
        viewerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="molecular-container">
      <div
        ref={containerRef}
        className="molecular-canvas"
      />

      {loading && (
        <div className="viewer-message">
          {t.loading}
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

export default MolecularViewer;