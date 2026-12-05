import type { ViewerTranslations } from "../i18n/types";
import type { SelectedAtom } from "../utils/atomSelection";
import "../styles/close-button.css";

interface AtomInfoPanelProps {
  selectedAtom: SelectedAtom;
  translations: ViewerTranslations;
  onClose: () => void;
}

function AtomInfoPanel({
  selectedAtom,
  translations: t,
  onClose,
}: AtomInfoPanelProps) {
  return (
    <div className="atom-info">
      <button
        className="close-button"
        onClick={onClose}
        aria-label={t.closeInformation}
      >
        ×
      </button>

      <h3>
        {selectedAtom.residue}
        <span style={{ fontSize: 20, color: selectedAtom.color }}>
          {" "}●
        </span>
      </h3>

      <p>
        {selectedAtom.aminoAcidCode
          ? `${t.aminoAcids[selectedAtom.aminoAcidCode]}, ${t.aminoAcidDescription}`
          : t[selectedAtom.descriptionKey]}
      </p>

      <div className="atom-details">
        <div className="atom-details-row">
          <span>
            ● {t.atom}: <strong>{selectedAtom.name}</strong>
          </span>
          <span>
            ● {t.element}: <strong>{selectedAtom.element}</strong>
          </span>
        </div>

        <div className="atom-details-row">
          <span>
            ● {t.residue}: <strong>{selectedAtom.residueNumber}</strong>
          </span>
          <span>
            ● {t.chain}: <strong>{selectedAtom.chain}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

export default AtomInfoPanel;