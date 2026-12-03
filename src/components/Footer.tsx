import type { Language } from "../i18n/types";
import { getTranslations } from "../i18n";
import "../styles/footer.css";

interface FooterProps {
  language: Language;
}

function Footer({ language }: FooterProps) {
  const t = getTranslations(language).footer;

  return (
    <footer className="app-footer">
      <span>{t.rotate}</span>
      <span>{t.zoom}</span>
    </footer>
  );
}

export default Footer;