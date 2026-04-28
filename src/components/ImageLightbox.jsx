import { useEffect, useState } from "react";

function ImageLightbox({ item, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [item]);

  useEffect(() => {
    if (!item) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
      if (event.key === "ArrowRight" && activeIndex < item.images.length - 1) {
        setActiveIndex((index) => index + 1);
      }
      if (event.key === "ArrowLeft" && activeIndex > 0) {
        setActiveIndex((index) => index - 1);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, item, onClose]);

  if (!item) {
    return null;
  }

  const hasMultiple = item.images.length > 1;

  return (
    <div className="modal-shell" role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-card modal-card--gallery">
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close image preview">
          ×
        </button>

        <div className="lightbox">
          <div className="lightbox__hero">
            <img src={item.images[activeIndex]} alt={item.title} />
          </div>
          <div className="lightbox__meta">
            <div>
              <p className="eyebrow">Design Preview</p>
              <h2>{item.title}</h2>
              <p>{item.subtitle}</p>
            </div>
            {hasMultiple ? (
              <div className="lightbox__controls">
                <button
                  className="button button--ghost"
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((index) => Math.max(index - 1, 0))}
                >
                  Previous
                </button>
                <span>
                  {activeIndex + 1} / {item.images.length}
                </span>
                <button
                  className="button button--ghost"
                  type="button"
                  disabled={activeIndex === item.images.length - 1}
                  onClick={() =>
                    setActiveIndex((index) => Math.min(index + 1, item.images.length - 1))
                  }
                >
                  Next
                </button>
              </div>
            ) : null}
          </div>

          {hasMultiple ? (
            <div className="lightbox__thumbs">
              {item.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={`lightbox__thumb ${index === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <img src={image} alt={`${item.title} ${index + 1}`} />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ImageLightbox;
