import { useState } from "react";

import ProteinStructureViewer, {
  type ProteinStructureStage,
} from "../components/ProteinStructureViewer";

import Footer from "../components/Footer";

import type { Language } from "../i18n/types";
import { getTranslations } from "../i18n";

import "../styles/protein-structure/protein-stages.css";
import "../styles/protein-structure/protein-structure.css";

interface ProteinStructurePageProps {
  language: Language;
}

function ProteinStructurePage({
  language,
}: ProteinStructurePageProps) {
  const [stage, setStage] = useState<ProteinStructureStage>("primary");

  const t = getTranslations(language).proteinStructure;
  const viewerTranslations = getTranslations(language).viewer;

  const stageContent = {
    primary: {
      title: t.primaryTitle,
      description: t.primaryDescription,
    },
    secondary: {
      title: t.secondaryTitle,
      description: t.secondaryDescription,
    },
    tertiary: {
      title: t.tertiaryTitle,
      description: t.tertiaryDescription,
    },
    quaternary: {
      title: t.quaternaryTitle,
      description: t.quaternaryDescription,
    },
  };

  const currentContent = stageContent[stage];

  const stages: {
    id: ProteinStructureStage;
    label: string;
  }[] = [
    { id: "primary", label: t.primary },
    { id: "secondary", label: t.secondary },
    { id: "tertiary", label: t.tertiary },
    { id: "quaternary", label: t.quaternary },
  ];

  return (
    <>
      <div className="viewer-background">
        <ProteinStructureViewer
          stage={stage}
          translations={viewerTranslations}
          pageTranslations={t}
        />
      </div>

      <div className="protein-structure-content">
        <section className="structure-info protein-structure-info">
          <div className="viewer-heading">
            <div className="viewer-title">
              <h2>{t.title}</h2>
              <p>{t.subtitle}</p>
            </div>
          </div>
        </section>
        

        <section className="protein-structure-panel">
          <nav className="protein-structure-stages">
            {stages.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  stage === item.id
                    ? "protein-stage-button active"
                    : "protein-stage-button"
                }
                onClick={() => setStage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="protein-structure-description">
            <h2>{currentContent.title}</h2>
            <p>{currentContent.description}</p>

            {stage === "secondary" && (
              <div className="protein-structure-legend">
                <span>
                  <i className="legend-color legend-helix" />
                  {t.alphaHelix}
                </span>

                <span>
                  <i className="legend-color legend-sheet" />
                  {t.betaSheet}
                </span>

                <span>
                  <i className="legend-color legend-loop" />
                  {t.loops}
                </span>
              </div>
            )}

            {stage === "quaternary" && (
              <div className="protein-structure-facts">
                <span>{t.biologicalUnit}</span>
                <span>{t.crystalCopies}</span>
              </div>
            )}
          </div>
        </section>

        <Footer language={language} />
      </div>
    </>
  );
}

export default ProteinStructurePage;