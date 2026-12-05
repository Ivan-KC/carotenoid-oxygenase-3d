import "../../styles/carotene-simulation/reaction-controls.css";

interface ReactionControlsProps {
  unlocked: boolean;
  running: boolean;
  completed: boolean;
  onStart: () => void;
  onReset: () => void;
  translations: {
    startReaction: string;
    reactionLocked: string;
    reactionReady: string;
    resetSimulation: string;
    reactionRunning: string;
    simulationCompleted: string;
  };
}

function ReactionControls({
  unlocked,
  running,
  completed,
  onStart,
  onReset,
  translations: t,
}: ReactionControlsProps) {
  if (completed) {
    return (
      <div className="reaction-controls reaction-controls-completed">
        <p aria-live="polite">
          {t.simulationCompleted}
        </p>

        <button
          type="button"
          className="common-button"
          onClick={onReset}
        >
          {t.resetSimulation}
        </button>
      </div>
    );
  }

  return (
    <div className="reaction-controls">
      <button
        type="button"
        className="common-button"
        onClick={onStart}
        disabled={!unlocked || running}
      >
        {t.startReaction}
      </button>

      <p aria-live="polite">
        {running
          ? t.reactionRunning
          : unlocked
            ? t.reactionReady
            : t.reactionLocked}
      </p>
    </div>
  );
}

export default ReactionControls;