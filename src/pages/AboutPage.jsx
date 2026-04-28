import { Link } from "react-router-dom";
import { aboutHighlights, designCategories } from "../data/siteData";

function AboutPage({ onOpenConsultation }) {
  return (
    <>
      <section className="page-hero">
        <div className="shell page-hero__content">
          <p className="eyebrow">About Averon Luxe</p>
          <h1>Interiors that feel elegant in the moment and practical over time.</h1>
          <p>
            The brand story centers on premium spaces, measured decisions, and details that shape
            how a home is actually lived in every day.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="shell story-grid">
          {aboutHighlights.map((item) => (
            <article className="story-card" key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block section-block--muted">
        <div className="shell room-links">
          <div>
            <p className="eyebrow">Browse By Room</p>
            <h2>Explore the design library</h2>
            <p>
              Each gallery carries over the original project assets and organizes them into a more
              consistent, responsive browsing experience.
            </p>
          </div>

          <div className="room-links__grid">
            {designCategories.map((category) => (
              <Link key={category.slug} className="room-link-card" to={`/designs/${category.slug}`}>
                <img src={category.heroImage} alt={category.label} />
                <div>
                  <h3>{category.label}</h3>
                  <p>{category.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell cta-band">
          <div>
            <p className="eyebrow">Let’s Plan</p>
            <h2>Ready to talk through your space?</h2>
            <p>We can start with one room or work backward from a broader home vision.</p>
          </div>
          <button className="button button--primary" type="button" onClick={onOpenConsultation}>
            Book A Consultation
          </button>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
