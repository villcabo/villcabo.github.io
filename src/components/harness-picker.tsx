"use client";

import { useState } from "react";
import { HARNESS_PARTS, type Content, type HarnessPart } from "@/content/types";
import { stageSignals } from "@/stage/signals";

interface HarnessPickerProps {
  label: string;
  parts: Content["ai"]["parts"];
}

export function HarnessPicker({ label, parts }: HarnessPickerProps) {
  const [selected, setSelected] = useState<HarnessPart>("rules");

  const choose = (part: HarnessPart) => {
    setSelected(part);
    stageSignals.part = part;
  };

  return (
    <>
      <div className="seg" role="group" aria-label={label}>
        {HARNESS_PARTS.map((part) => (
          <button key={part} type="button" aria-pressed={part === selected} onClick={() => choose(part)}>
            {parts[part].name}
          </button>
        ))}
      </div>
      <div className="parts" aria-live="polite">
        {HARNESS_PARTS.map((part) => (
          <p key={part} hidden={part !== selected}>
            {parts[part].text}
          </p>
        ))}
      </div>
    </>
  );
}
