import { useEffect, useCallback } from "react";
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
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [handleKeyDown]);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          &times;
        </button>

        {currentIndex > 0 && (
          <button
            className="lightbox-nav lightbox-prev"
            onClick={() => onNavigate(images[currentIndex - 1])}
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
          >
            &#8250;
          </button>
        )}
      </div>
    </div>
  );
};

export default Lightbox;
