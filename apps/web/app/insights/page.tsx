import { ArticleList } from "@/components/editorial-sections";
import { Closing, Eyebrow, PageHero } from "@/components/site-ui";
import { externalPublications } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Leadership Insights & Media",
  "Read published perspectives on leadership expectations, talent markets, organizational transformation and executive search.",
  "/insights",
);

export default function Insights() {
  return (
    <>
      <PageHero label="Insights" path="/insights" eyebrow="Media and thought leadership"
        title="Contributing to conversations on leadership and talent."
        intro="Perspectives on evolving leadership expectations, talent markets, organizational transformation and executive search." />
      <section className="section media-section">
        <div className="wrap">
          <div className="section-header"><Eyebrow>External publications</Eyebrow><h2>Selected reading.</h2></div>
          <ArticleList items={externalPublications} simplified />
        </div>
      </section>
      <Closing />
    </>
  );
}
