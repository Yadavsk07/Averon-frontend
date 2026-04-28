import { useEffect } from "react";
import ConsultationForm from "./ConsultationForm";

function ConsultationModal({ isOpen, onClose, showToast }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-shell" role="dialog" aria-modal="true" aria-label="Book consultation">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-card modal-card--form">
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close modal">
          ×
        </button>
        <div className="modal-card__intro">
          <p className="eyebrow">Free Consultation</p>
          <h2>Tell us about the space you want to transform.</h2>
          <p>
            Share the room type, rough budget, and what matters most. We will use it as the
            starting point for the design conversation.
          </p>
        </div>
        <ConsultationForm compact showToast={showToast} onSuccess={onClose} />
      </div>
    </div>
  );
}

export default ConsultationModal;
