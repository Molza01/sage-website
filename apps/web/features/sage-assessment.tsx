"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { dimensions } from "@/content/site";

export function SageAssessment({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const controls = useRef<Array<HTMLButtonElement | null>>([]);
  const interacted = useRef(false);

  function select(index: number) {
    interacted.current = true;
    setActive(index);
  }

  useEffect(() => {
    if (!interacted.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panel = document.getElementById(`${id}-panel-${active}`);
    if (!panel) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    void import("framer-motion/dom/mini").then(({ animate }) => {
      if (cancelled) return;
      const animation = animate(panel, { opacity: [0.68, 1] }, { duration: 0.22 });
      stop = () => animation.stop();
    }).catch(() => {});
    return () => { cancelled = true; stop?.(); };
  }, [active, id]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let target: number;
    switch (event.key) {
      case "ArrowRight": target = (index + 1) % dimensions.length; break;
      case "ArrowLeft": target = (index + dimensions.length - 1) % dimensions.length; break;
      case "Home": target = 0; break;
      case "End": target = dimensions.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(target);
    controls.current[target]?.focus();
  }

  return (
    <div className={`sage-widget${compact ? " sage-widget--compact" : ""}`}>
      <noscript>
        <style>{".sage-widget { display:block } .sage-tabs { display:none } .sage-detail[hidden] { display:block!important } .sage-noscript-label { display:block }"}</style>
      </noscript>
      <div className="sage-tabs" role="tablist" aria-label="SAGE assessment dimensions">
        {dimensions.map(([letter, name], index) => (
          <button key={letter} type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`} tabIndex={active === index ? 0 : -1}
            ref={(element) => { controls.current[index] = element; }}
            onClick={() => select(index)} onKeyDown={(event) => navigate(event, index)}>
            <span className="sage-letter" aria-hidden="true">{letter}</span><span>{name}</span>
          </button>
        ))}
      </div>
      {dimensions.map(([letter, name, type, question, detail], index) => (
        <div key={letter} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`}
          hidden={active !== index} tabIndex={0} className="sage-detail">
          <noscript><p className="sage-noscript-label">{name}</p></noscript>
          <p className="sage-type">{type}</p>
          <h3>{question}</h3>
          <p>{detail}</p>
        </div>
      ))}
    </div>
  );
}
