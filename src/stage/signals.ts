import type { HarnessPart } from "@/content/types";

interface StageSignals {
  part: HarnessPart;
  /** Remaining rotation of the card, in radians. The stage decays it to zero. */
  spin: number;
}

// The render loop reads this every frame, so it lives outside React state on purpose.
export const stageSignals: StageSignals = { part: "rules", spin: 0 };
