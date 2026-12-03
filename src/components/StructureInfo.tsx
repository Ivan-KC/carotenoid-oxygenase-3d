import { useState } from "react";
import type { Language } from "../i18n/types";
import { getTranslations } from "../i18n";
import "../styles/structure-info.css";

interface StructureInfoProps {
  language: Language;
}

function StructureInfo({ language }: StructureInfoProps) {
  const [expanded, setExpanded] = useState(false);
  const t = getTranslations(language).structure;

  return (
    <section className="structure-info">
      <div className="viewer-heading">
        <div className="viewer-title">
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <span className="status">{t.status}</span>
      </div>

      {expanded && (
        <div className="structure-details">
          <div className="structure-detail">
            <span>{t.pdbCode}</span>
            <strong>2BIW</strong>
          </div>

          <div className="structure-detail">
            <span>{t.organism}</span>
            <strong>Synechocystis sp. PCC 6803</strong>
          </div>

          <div className="structure-detail">
            <span>{t.resolution}</span>
            <strong>2.39 Å</strong>
          </div>

          <div className="structure-detail">
            <span>{t.ligand}</span>
            <strong>3ON</strong>
          </div>
        </div>
      )}

      <button
        className="structure-toggle"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-label={expanded ? t.hideInformation : t.showInformation}
      >
        <span>{expanded ? t.hideInformation : t.showInformation}</span>
        <span className={`structure-chevron ${expanded ? "expanded" : ""}`}>
          ▼
        </span>
      </button>
    </section>
  );
}

export default StructureInfo;