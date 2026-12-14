import { alignments } from "@/content/site";

export function PhilosophyMap() {
  return (
    <div className="philosophy-visual">
      <svg viewBox="0 0 620 360" aria-hidden="true" className="philosophy-lines">
        <defs>
          <pattern id="philosophy-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="currentColor" opacity=".32" />
          </pattern>
        </defs>
        <rect x="0" y="1" width="620" height="358" fill="url(#philosophy-grid)" />
        <g stroke="currentColor" fill="none">
          <circle cx="224" cy="162" r="128" opacity=".62" />
          <circle cx="396" cy="162" r="128" opacity=".62" />
          <circle cx="224" cy="162" r="112" opacity=".23" />
          <circle cx="396" cy="162" r="112" opacity=".23" />
          <path className="philosophy-connector" pathLength="1" d="M224 162H396M310 66v239" opacity=".8" />
          <path d="m310 150 12 12-12 12-12-12Z" fill="#161713" />
          <path d="M310 156v12m-6-6h12M302 309h16" />
          <circle cx="96" cy="162" r="3" fill="currentColor" />
          <circle cx="524" cy="162" r="3" fill="currentColor" />
        </g>
      </svg>
      <div className="philosophy-labels">
        {alignments.map(({ title, items }) => (
          <details key={title}>
            <summary>{title.replace("The ", "")}</summary>
            <ul>{items.map(([label, description]) => <li key={label} title={description}>{label}</li>)}</ul>
          </details>
        ))}
      </div>
      <p className="philosophy-result">Enduring leadership performance</p>
    </div>
  );
}
