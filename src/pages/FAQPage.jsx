import { useState } from "react";
import { faqItems, galleryCatalog } from "../data/siteData";
import ImageLightbox from "../components/ImageLightbox";
import PreviewModal from "../components/PreviewModal";

const previewKeys = ["kitchen", "bedroom", "wardrobe"];

function FAQPage({ onOpenConsultation, showToast }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [previewKey, setPreviewKey] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  const copyPageUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast?.("FAQ page link copied to clipboard.", "success");
    } catch (error) {
      showToast?.("Copy failed. You can still share the address from your browser.", "error");
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="shell page-hero__content">
          <p className="eyebrow">FAQ</p>
          <h1>Answers to the most common questions about the design journey.</h1>
          <p>
            A quick place to understand process, scope, and how the upgraded consultation flow
            works.
          </p>
          <div className="page-hero__actions">
            <button className="button button--primary" type="button" onClick={onOpenConsultation}>
              Book Consultation
            </button>
            <button className="button button--ghost" type="button" onClick={copyPageUrl}>
              Share This Page
            </button>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell faq-layout">
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <article className={`faq-card ${openIndex === index ? "open" : ""}`} key={item.question}>
                <button className="faq-card__trigger" type="button" onClick={() => setOpenIndex(index)}>
                  <span>{item.question}</span>
                  <span>{openIndex === index ? "−" : "+"}</span>
                </button>
                <div className="faq-card__body">
                  <p>{item.answer}</p>
                  {previewKeys[index - 1] ? (
                    <button
                      className="button button--secondary"
                      type="button"
                      onClick={() => setPreviewKey(previewKeys[index - 1])}
                    >
                      Open Gallery Preview
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <aside className="faq-side-panel">
            <p className="eyebrow">Need A Human</p>
            <h2>Sometimes it’s easier to talk it through.</h2>
            <p>
              Share the room type, priorities, and budget range, and we can take it from there.
            </p>
            <button className="button button--primary button--full" type="button" onClick={onOpenConsultation}>
              Start Consultation
            </button>
          </aside>
        </div>
      </section>

      <PreviewModal
        category={previewKey ? galleryCatalog[previewKey] : null}
        onClose={() => setPreviewKey(null)}
        onOpenImage={(item) => {
          setPreviewKey(null);
          setLightboxItem(item);
        }}
      />
      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}

export default FAQPage;
