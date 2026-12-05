import { useState } from "react";

import CaroteneViewer from "../components/simulation/CaroteneViewer";
import CaroteneSlider from "../components/simulation/CaroteneSlider";
import ReactionControls from "../components/simulation/ReactionControls";
import ReactionAnimation, {
  type ReactionStage,
} from "../components/simulation/ReactionAnimation";
import ReactionResultModal from "../components/simulation/ReactionResultModal";
import SimulationInfo from "../components/simulation/SimulationInfo";
import Footer from "../components/Footer";

import type { Language } from "../i18n/types";
import { getTranslations } from "../i18n";

import "../styles/carotene-simulation/simulation-controls.css";

interface CaroteneSimulationPageProps {
  language: Language;
}

function CaroteneSimulationPage({
  language,
}: CaroteneSimulationPageProps) {
  const t = getTranslations(language).simulation;

  const [progress, setProgress] = useState(0);
  const [reactionStarted, setReactionStarted] = useState(false);
  const [reactionStage, setReactionStage] =
    useState<ReactionStage>("idle");
  const [resultModalOpen, setResultModalOpen] = useState(false);

  const reactionUnlocked = progress === 100;
  const simulationCompleted = reactionStage === "completed";

  function handleProgressChange(value: number) {
    if (reactionStarted || simulationCompleted) return;

    setProgress(value);
    setReactionStage("idle");
    setResultModalOpen(false);
  }

  function handleStartReaction() {
    if (
      !reactionUnlocked ||
      reactionStarted ||
      simulationCompleted
    ) {
      return;
    }

    setResultModalOpen(false);
    setReactionStarted(true);
  }

  function handleReactionComplete() {
    setResultModalOpen(true);
  }

  function handleResetSimulation() {
    setResultModalOpen(false);
    setReactionStarted(false);
    setReactionStage("idle");
    setProgress(0);
  }

  return (
    <>
      <div className="viewer-background">
        <CaroteneViewer
          progress={progress}
          reactionStage={reactionStage}
          translations={getTranslations(language).viewer}
        />
      </div>

      <div className="simulation-content">
        <SimulationInfo language={language} />

        <div className="simulation-controls-panel">
          {!simulationCompleted && (
            <CaroteneSlider
              value={progress}
              onChange={handleProgressChange}
              disabled={reactionStarted}
              translations={t}
            />
          )}

          <ReactionControls
            unlocked={reactionUnlocked}
            running={reactionStarted}
            completed={simulationCompleted}
            onStart={handleStartReaction}
            onReset={handleResetSimulation}
            translations={t}
          />
        </div>

        <Footer language={language} />
      </div>

      <ReactionAnimation
        active={reactionStarted}
        onStageChange={setReactionStage}
        onComplete={handleReactionComplete}
      />

      <ReactionResultModal
        open={resultModalOpen}
        onClose={() => setResultModalOpen(false)}
        translations={t.resultModal}
      />
    </>
  );
}

export default CaroteneSimulationPage;