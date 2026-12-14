"use client";

import { useEffect, useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Photo, TextLink } from "@/components/site-ui";
import { services } from "@/content/site";

export function Expertise() {
  const [open, setOpen] = useState<number | null>(0);
  const [preview, setPreview] = useState<number | null>(null);
  const [hoverable, setHoverable] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 960px) and (hover: hover)");
    const update = () => setHoverable(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const active = (hoverable ? preview : null) ?? open;
  const service = services[active ?? 0];

  return (
    <div className="expertise-layout">
      <div className="service-visual" aria-hidden="true">
        <Photo key={service.id} photo={service.photo} sizes="(min-width: 1200px) 540px, 45vw" decorative />
      </div>
      <div className="service-list" onPointerLeave={() => setPreview(null)}>
        {services.map((item, index) => (
          <div className="service-item" key={item.id}
            onPointerEnter={(event) => { if (hoverable && event.pointerType === "mouse") setPreview(index); }}>
            <h3>
              <button type="button" id={`service-${item.id}`} aria-expanded={active === index}
                aria-controls={`summary-${item.id}`} onFocus={() => setPreview(null)}
                onClick={() => { setPreview(null); setOpen(open === index ? null : index); }}>
                <span className="row-index" aria-hidden="true">0{index + 1}</span>
                <span>{item.name}</span>{active === index ? <Minus size={19} aria-hidden="true" /> : <Plus size={19} aria-hidden="true" />}
              </button>
            </h3>
            <div className="service-summary" id={`summary-${item.id}`} role="region" aria-labelledby={`service-${item.id}`} hidden={active !== index}>
              <p>{item.headline}</p>
              {item.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <TextLink href={`/about#${item.id}`}>Explore {item.name}</TextLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
