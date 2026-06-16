import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import "./Lightbox.css";

const Lightbox = ({ image, images, onClose, onNavigate }) => {
  const currentIndex = images.findIndex((img) => img.id === image.id);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && currentIndex < images.length - 1)
        onNavigate(images[currentIndex + 1]);
      if (e.key === "ArrowLeft" && currentIndex > 0)
        onNavigate(images[currentIndex - 1]);
    },
    [currentIndex, images, onClose, onNavigate],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return createPortal(
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          &times;
        </button>

        {currentIndex > 0 && (
          <button
            className="lightbox-nav lightbox-prev"
            onClick={() => onNavigate(images[currentIndex - 1])}
            aria-label="Previous image"
          >
            &#8249;
          </button>
        )}

        <img src={image.url} alt={image.title} className="lightbox-image" />

        <div className="lightbox-info">
          <h2>{image.title}</h2>
          <p>
            {image.category} &bull; {currentIndex + 1} / {images.length}
          </p>
        </div>

        {currentIndex < images.length - 1 && (
          <button
            className="lightbox-nav lightbox-next"
            onClick={() => onNavigate(images[currentIndex + 1])}
            aria-label="Next image"
          >
            &#8250;
          </button>
        )}
      </div>
    </div>,
    document.body,
  );
};

export default Lightbox;
