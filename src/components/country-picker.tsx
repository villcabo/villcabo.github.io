"use client";

import { useState } from "react";
import { CURRENCIES } from "@/content/profile";
import { DESTINATIONS, type Content, type Destination } from "@/content/types";
import { stageSignals } from "@/stage/signals";

export function CountryPicker({ content }: { content: Content["crossborder"] }) {
  const [country, setCountry] = useState<Destination>("br");

  const choose = (next: Destination) => {
    setCountry(next);
    stageSignals.spin = Math.PI * 2;
  };

  return (
    <>
      <div className="seg" role="group" aria-label={content.choose}>
        {DESTINATIONS.map((option) => (
          <button key={option} type="button" aria-pressed={option === country} onClick={() => choose(option)}>
            {content.countries[option]}
          </button>
        ))}
      </div>
      <div className="flow" aria-live="polite">
        <p>
          <b>BOB</b>
          {content.pays}
        </p>
        <p>
          <b>USDT</b>
          {content.settles}
        </p>
        <p>
          <b>{CURRENCIES[country]}</b>
          {content.receives} {content.countries[country]}
        </p>
      </div>
    </>
  );
}
