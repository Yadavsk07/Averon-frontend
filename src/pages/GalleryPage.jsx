import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import GalleryGrid from "../components/GalleryGrid";
import ImageLightbox from "../components/ImageLightbox";
import SectionHeading from "../components/SectionHeading";
import { galleryCatalog } from "../data/siteData";

function GalleryPage({ onOpenConsultation, showToast }) {
  const { categorySlug } = useParams();
  const [lightboxItem, setLightboxItem] = useState(null);

  const category = useMemo(() => galleryCatalog[categorySlug], [categorySlug]);

  if (!category) {
    return (
      <section className="section-block">
        <div className="shell empty-state">
          <p className="eyebrow">Not Found</p>
          <h1>That gallery does not exist.</h1>
          <Link className="button button--primary" to="/">
            Return Home
          </Link>
        </div>
      </section>
    );
  }

  const handleShare = async () => {
    try {
      const url = window.location.href;
      if (navigator.share) {
        await navigator.share({ title: category.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast?.("Gallery link copied to clipboard.", "success");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        showToast?.("Unable to share right now. Please copy the URL from your browser.", "error");
      }
    }
  };

  return (
    <>
      <section className="gallery-hero">
        <img className="gallery-hero__image" src={category.heroImage} alt={category.title} />
        <div className="gallery-hero__overlay" />
        <div className="shell gallery-hero__content">
          <p className="eyebrow">Design Gallery</p>
          <h1>{category.title}</h1>
          <p>{category.description}</p>
          <div className="gallery-hero__actions">
            <button className="button button--primary" type="button" onClick={onOpenConsultation}>
              Book Consultation
            </button>
            <button className="button button--ghost" type="button" onClick={handleShare}>
              Share This Page
            </button>
          </div>
        </div>
      </section>

      {category.sections.map((section) => (
        <section className="section-block" key={section.title}>
          <div className="shell">
            <SectionHeading title={section.title} description={section.description} />
            <GalleryGrid items={section.items} onOpenImage={setLightboxItem} />
          </div>
        </section>
      ))}

      <section className="section-block section-block--muted">
        <div className="shell cta-band">
          <div>
            <p className="eyebrow">Need Something More Specific</p>
            <h2>Let’s shape a version that fits your room, layout, and budget.</h2>
            <p>Bring a favorite reference from the gallery and we can use it as a starting point.</p>
          </div>
          <button className="button button--primary" type="button" onClick={onOpenConsultation}>
            Talk To A Designer
          </button>
        </div>
      </section>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}

export default GalleryPage;
