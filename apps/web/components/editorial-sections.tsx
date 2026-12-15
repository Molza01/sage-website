import { ArrowUpRight, Fingerprint, Globe2, ScanSearch, ShieldCheck, UsersRound } from "lucide-react";
import { articles, capabilities } from "@/content/site";
import { Eyebrow, TextLink } from "@/components/site-ui";

const capabilityIcons = [Globe2, UsersRound, ScanSearch, ShieldCheck, Fingerprint] as const;

export function Capabilities() {
  return (
    <section className="section capabilities-section">
      <div className="wrap capabilities-layout">
        <div data-reveal><Eyebrow>Delivery capabilities</Eyebrow><h2>How we deliver.</h2></div>
        <ul className="capabilities-list">
          {capabilities.map((item, index) => {
            const Icon = capabilityIcons[index];
            return <li key={item}><Icon size={22} strokeWidth={1.45} aria-hidden="true" />{item}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}

type ArticleItem = {
  publication: string;
  kind?: string;
  title: string;
  byline?: string;
  date?: string;
  dateLabel?: string;
  summary?: string;
  href: string;
};

export function ArticleList({
  compact = false,
  items = articles,
  simplified = false,
}: {
  compact?: boolean;
  items?: readonly ArticleItem[];
  simplified?: boolean;
}) {
  return (
    <div className={`article-list${compact ? " article-list--compact" : ""}`}>
      {items.map((article) => (
        <article key={article.href} className="article-card">
          <div className="article-label">
            <span>{article.publication}</span>
            {!simplified && article.kind && <span className="article-kind">{article.kind}</span>}
          </div>
          <div className="article-content">
            <h3>
              <a href={article.href} target="_blank" rel="noopener noreferrer">
                <span className="article-title">{article.title}</span><span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </h3>
            {!simplified && !compact && article.summary && <p>{article.summary}</p>}
            {!simplified && article.date && (
              <p className="article-byline">{article.byline} <span aria-hidden="true">·</span> <time dateTime={article.date}>{article.dateLabel}</time></p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function MediaPreview() {
  return (
    <section className="section media-section">
      <div className="wrap">
        <div className="section-header section-header--split">
          <div data-reveal><Eyebrow>Media and thought leadership</Eyebrow><h2>Contributing to conversations on leadership and talent.</h2></div>
          <TextLink href="/insights">Explore Insights</TextLink>
        </div>
        <ArticleList compact />
      </div>
    </section>
  );
}
