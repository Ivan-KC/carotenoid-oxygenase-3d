import "../../styles/close-button.css";
import "../../styles/carotene-simulation/reaction-modal.css";

interface ReactionResultModalTranslations {
  title: string;
  badge: string;
  whatHappenedTitle: string;
  whatHappenedDescription: string;
  whatIsRetinalTitle: string;
  whatIsRetinalDescription: string;
  humanUsesTitle: string;
  visionTitle: string;
  visionDescription: string;
  developmentTitle: string;
  developmentDescription: string;
  tissuesTitle: string;
  tissuesDescription: string;
  retinolNote: string;
  close: string;
}

interface ReactionResultModalProps {
  open: boolean;
  onClose: () => void;
  translations: ReactionResultModalTranslations;
}

function ReactionResultModal({
  open,
  onClose,
  translations: t,
}: ReactionResultModalProps) {
  if (!open) return null;

  return (
    <div
      className="reaction-modal-backdrop"
      onClick={onClose}
    >
      <section className="reaction-modal-wrapper">
        <section
          className="reaction-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reaction-modal-title"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="reaction-modal-header">
            <span className="reaction-modal-badge">
              {t.badge}
            </span>

            <button
              type="button"
              className="reaction-modal-close close-button"
              onClick={onClose}
              aria-label={t.close}
            >
              ×
            </button>
          </div>

          <h2 id="reaction-modal-title">
            {t.title}
          </h2>

          <div className="reaction-modal-section">
            <h3>{t.whatHappenedTitle}</h3>
            <p>{t.whatHappenedDescription}</p>
          </div>

          <div className="reaction-modal-section">
            <h3>{t.whatIsRetinalTitle}</h3>
            <p>{t.whatIsRetinalDescription}</p>
          </div>

          <div className="reaction-modal-section">
            <h3>{t.humanUsesTitle}</h3>

            <div className="reaction-modal-use">
              <h4>{t.visionTitle}</h4>
              <p>{t.visionDescription}</p>
            </div>

            <div className="reaction-modal-use">
              <h4>{t.developmentTitle}</h4>
              <p>{t.developmentDescription}</p>
            </div>

            <div className="reaction-modal-use">
              <h4>{t.tissuesTitle}</h4>
              <p>{t.tissuesDescription}</p>
            </div>
          </div>

          <p className="reaction-modal-note">
            {t.retinolNote}
          </p>

          <button
            type="button"
            className="reaction-modal-button common-button"
            onClick={onClose}
          >
            {t.close}
          </button>
        </section>
      </section>
    </div>
  );
}

export default ReactionResultModal;