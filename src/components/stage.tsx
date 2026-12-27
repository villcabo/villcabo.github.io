"use client";

import { useEffect, useRef } from "react";

export function Stage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let dispose: (() => void) | undefined;
    let unmounted = false;

    import("@/stage/create-stage")
      .then(({ createStage }) => createStage(canvas))
      .then((cleanup) => {
        if (unmounted) return cleanup();
        dispose = cleanup;
        document.documentElement.dataset.stage = "ready";
      })
      // Without WebGL the page still reads well: the stylesheet lays the stack layers out as a list.
      .catch((error: unknown) => console.warn("The 3D card is not available.", error));

    return () => {
      unmounted = true;
      delete document.documentElement.dataset.stage;
      dispose?.();
    };
  }, []);

  return <canvas ref={canvasRef} className="stage" aria-hidden="true" />;
}
