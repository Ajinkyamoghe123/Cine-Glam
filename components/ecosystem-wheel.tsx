"use client";

import { useState, type CSSProperties } from "react";

const ecosystem = [
  { title: "Strategy", copy: "Set the direction around your audience, goals and opportunity." },
  { title: "Branding", copy: "Make your identity distinctive, consistent and easy to recognise." },
  { title: "Social Media", copy: "Build a useful, recognisable presence people want to follow." },
  { title: "Paid Media", copy: "Put the right message in front of the right audience." },
  { title: "Production", copy: "Create photography, film and content made for every channel." },
  { title: "Influencer & PR", copy: "Grow your reach through creators and brand conversations." },
  { title: "Web & SEO", copy: "Give customers a clear place to discover you and take action." },
];

export function EcosystemWheel() {
  const [active, setActive] = useState(0);
  const item = ecosystem[active];
  return (
    <section className="ecosystem-wheel-section" aria-labelledby="ecosystem-wheel-title" data-reveal>
      <div className="ecosystem-wheel-section__intro">
        <p className="eyebrow">One connected ecosystem</p>
        <h2 id="ecosystem-wheel-title">Your brand<br />at the centre.</h2>
        <p>Pick a part of the wheel. See how each discipline helps move your brand forward.</p>
      </div>
      <div className="ecosystem-wheel" aria-label="Interactive brand growth ecosystem">
        <div className="ecosystem-wheel__rings" aria-hidden="true" />
        <div className="ecosystem-wheel__core" aria-live="polite">
          <span className="eyebrow">{String(active + 1).padStart(2,"0")} / 07</span>
          <strong key={item.title}>{item.title}</strong>
          <p>{item.copy}</p>
        </div>
        {ecosystem.map((node, index) => {
          const angle = (index * 360) / ecosystem.length;
          return <button
            aria-pressed={active === index}
            className={active === index ? "ecosystem-wheel__node is-active" : "ecosystem-wheel__node"}
            key={node.title}
            onClick={() => setActive(index)}
            style={{ "--wheel-angle": `${angle}deg` } as CSSProperties}
            type="button"
          ><span>{String(index + 1).padStart(2,"0")}</span>{node.title}</button>;
        })}
      </div>
    </section>
  );
}
