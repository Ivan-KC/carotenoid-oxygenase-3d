import type { Language } from "../../i18n/types";
import { getTranslations } from "../../i18n";

import "../../styles/structure-info.css";

interface SimulationInfoProps {
  language: Language;
}

function SimulationInfo({ language }: SimulationInfoProps) {
  const t = getTranslations(language).simulation;

  return (
    <section className="structure-info simulation-info">
      <div className="viewer-heading">
        <div className="viewer-title">
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>
      </div>
    </section>
  );
}

export default SimulationInfo;