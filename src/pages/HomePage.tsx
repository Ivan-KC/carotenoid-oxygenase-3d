import MolecularViewer from "../components/MolecularViewer";
import StructureInfo from "../components/StructureInfo";
import Footer from "../components/Footer";

import type { Language } from "../i18n/types";
import { getTranslations } from "../i18n";

interface HomePageProps {
  language: Language;
}

function HomePage({ language }: HomePageProps) {
  return (
    <>
      <div className="viewer-background">
        <MolecularViewer
          translations={getTranslations(language).viewer}
        />
      </div>

      <div className="home-content">
        <StructureInfo language={language} />
        <Footer language={language} />
      </div>
    </>
  );
}

export default HomePage;