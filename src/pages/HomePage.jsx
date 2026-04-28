import { Link } from "react-router-dom";
import ConsultationForm from "../components/ConsultationForm";
import SectionHeading from "../components/SectionHeading";
import {
  designCategories,
  processSteps,
  stats,
  testimonials
} from "../data/siteData";

function HomePage({ onOpenConsultation, showToast }) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-section__media">
          <img src="/assets/hero_interior.png" alt="Luxury interior living room" />
        </div>
        <div className="hero-section__overlay" />
        <div className="shell hero-section__content">
          <div className="hero-copy">
            <p className="eyebrow">Premium Home Interiors</p>
            <h1>Your dream home deserves design that feels calm, considered, and built to last.</h1>
            <p className="hero-copy__lead">
              Explore kitchens, bedrooms, wardrobes, and living spaces shaped for modern Indian
              homes with premium finishes and practical comfort.
            </p>
            <div className="hero-copy__actions">
              <button className="button button--primary" type="button" onClick={onOpenConsultation}>
                Book Free Consultation
              </button>
              <a className="button button--ghost" href="#designs">
                Explore Designs
              </a>
            </div>
          </div>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="feature-strip">
            <div>
              <span className="feature-strip__label">Design-led execution</span>
              <p>Clear layouts, premium materials, and a smoother handoff from concept to delivery.</p>
            </div>
            <div>
              <span className="feature-strip__label">Room-by-room inspiration</span>
              <p>Browse actual category galleries before you decide where to begin.</p>
            </div>
            <div>
              <span className="feature-strip__label">Consultation-ready</span>
              <p>Submit your project details directly through the upgraded backend flow.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" id="designs">
        <div className="shell">
          <SectionHeading
            eyebrow="Design Gallery"
            title="Explore interiors by room type"
            description="Each gallery page keeps the original project’s visual library, now presented inside a cleaner React experience."
            align="center"
          />

          <div className="category-grid">
            {designCategories.map((category) => (
              <article className="category-card" key={category.slug}>
                <img src={category.heroImage} alt={category.label} />
                <div className="category-card__body">
                  <h3>{category.label}</h3>
                  <p>{category.shortDescription}</p>
                  <Link className="button button--secondary" to={`/designs/${category.slug}`}>
                    View Designs
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--muted" id="process">
        <div className="shell">
          <SectionHeading
            eyebrow="How It Works"
            title="A structured path from idea to finished space"
            description="We kept the original project narrative here, but tightened the experience so it reads more like a polished product flow."
          />

          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-card" key={step.step}>
                <span className="process-card__step">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell showcase-grid">
          <div className="showcase-copy">
            <p className="eyebrow">Thoughtful Interiors</p>
            <h2>Beautiful spaces work harder when storage, lighting, and circulation are designed together.</h2>
            <p>
              The redesign leans into clarity: fewer loose pages, stronger room-based navigation,
              and more responsive layouts across phones, tablets, and desktops.
            </p>
            <button className="button button--primary" type="button" onClick={onOpenConsultation}>
              Discuss Your Space
            </button>
          </div>
          <div className="showcase-panel">
            <img src="/assets/living room.png.jpg" alt="Interior design showcase" />
          </div>
        </div>
      </section>

      <section className="section-block section-block--muted" id="testimonials">
        <div className="shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="What clients value most"
            description="A blend of aesthetics, process clarity, and confidence in the final outcome."
            align="center"
          />

          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article className="testimonial-card" key={testimonial.name}>
                <p>“{testimonial.quote}”</p>
                <div className="testimonial-card__footer">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.city}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell consultation-panel">
          <div className="consultation-panel__copy">
            <p className="eyebrow">Free Consultation</p>
            <h2>Start the conversation with the room you want to transform.</h2>
            <p>
              Whether it is a kitchen refresh, a calmer bedroom, a wardrobe plan, or a full-home
              discussion, this form now connects to the new Node and Mongo backend.
            </p>
          </div>
          <ConsultationForm showToast={showToast} />
        </div>
      </section>
    </>
  );
}

export default HomePage;
