"use client";

import { useState } from "react";
import { processStages } from "../lib/content";

const stageLabels = ["Start with the why", "See the whole picture", "Know the landscape", "Set a clear direction", "Make a shared plan", "Bring it into the world", "Learn and adjust", "Build on what works"] ;
const stageMarks = ["◎", "◉", "⌕", "✳", "▤", "✦", "↗", "∞"];

export function ProcessExperience() {
  const [active, setActive] = useState(0);
  const stage = processStages[active];

  return (
    <section className="process-experience" aria-label="Explore our eight-step process">
      <div className="process-experience__layout">
        <div className="process-experience__visual" key={stage.number}>
          <div className="process-experience__orbit process-experience__orbit--one" />
          <div className="process-experience__orbit process-experience__orbit--two" />
          <span className="process-experience__spark process-experience__spark--one">✳</span>
          <span className="process-experience__spark process-experience__spark--two">✦</span>
          <span className="process-experience__visual-mark">{stageMarks[active]}</span>
          <span className="process-experience__visual-number">{stage.number}</span>
          <span className="process-experience__visual-caption">CINEGLAM / STEP {stage.number}</span>
        </div>
        <div className="process-experience__content" aria-live="polite">
          <p className="eyebrow">{stageLabels[active]}</p>
          <h3>{stage.title}<span>.</span></h3>
          <p>{stage.description}</p>
          <div className="process-experience__controls">
            <button type="button" aria-label="Previous step" onClick={() => setActive((active + processStages.length - 1) % processStages.length)}>←</button>
            <span>{stage.number} <i>/ 08</i></span>
            <button type="button" aria-label="Next step" onClick={() => setActive((active + 1) % processStages.length)}>→</button>
          </div>
        </div>
      </div>
      <div className="process-experience__tabs" role="group" aria-label="Choose a process step">
        {processStages.map((item, index) => (
          <button
            aria-pressed={active === index}
            className={active === index ? "is-active" : ""}
            key={item.number}
            onClick={() => setActive(index)}
            type="button"
          >
            <span>{item.number}</span>{item.title}<i aria-hidden="true">↗</i>
          </button>
        ))}
      </div>
    </section>
  );
}
