import { Link } from "react-router-dom";
import GalleryGrid from "./GalleryGrid";

function PreviewModal({ category, onClose, onOpenImage }) {
  if (!category) {
    return null;
  }

  const previewItems = category.sections[0]?.items.slice(0, 4) || [];

  return (
    <div className="modal-shell" role="dialog" aria-modal="true" aria-label={`${category.title} preview`}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-card modal-card--preview">
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close preview">
          ×
        </button>
        <div className="modal-card__intro">
          <p className="eyebrow">Gallery Preview</p>
          <h2>{category.title}</h2>
          <p>{category.description}</p>
        </div>
        <GalleryGrid items={previewItems} onOpenImage={onOpenImage} />
        <div className="modal-card__footer">
          <Link className="button button--primary" to={`/designs/${category.slug}`} onClick={onClose}>
            Open Full Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PreviewModal;
