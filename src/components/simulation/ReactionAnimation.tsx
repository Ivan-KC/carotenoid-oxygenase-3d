import { useEffect, useRef } from "react";

export type ReactionStage =
  | "idle"
  | "preparing"
  | "cleavage"
  | "separating"
  | "completed";

interface ReactionAnimationProps {
  active: boolean;
  onStageChange: (stage: ReactionStage) => void;
  onComplete: () => void;
}

function ReactionAnimation({
  active,
  onStageChange,
  onComplete,
}: ReactionAnimationProps) {
  // Conservamos las últimas funciones recibidas sin reiniciar la secuencia.
  const onStageChangeRef = useRef(onStageChange);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onStageChangeRef.current = onStageChange;
    onCompleteRef.current = onComplete;
  }, [onStageChange, onComplete]);

  useEffect(() => {
    if (!active) return;

    const timers: number[] = [];

    function schedule(callback: () => void, delay: number) {
      timers.push(window.setTimeout(callback, delay));
    }

    // 1. La molécula se estabiliza en el sitio activo.
    onStageChangeRef.current("preparing");

    // 2. Se destaca el enlace central 15,15'.
    schedule(() => {
      onStageChangeRef.current("cleavage");
    }, 1200);

    // 3. Las dos mitades comienzan a separarse.
    schedule(() => {
      onStageChangeRef.current("separating");
    }, 2600);

    // 4. La reacción termina y se muestran los productos.
    schedule(() => {
      onStageChangeRef.current("completed");
      onCompleteRef.current();
    }, 4200);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [active]);

  // Este componente coordina la secuencia; el visor realiza los cambios 3D.
  return null;
}

export default ReactionAnimation;