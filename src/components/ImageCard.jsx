import { useRef, useEffect, useState } from "react";
import "./ImageCard.css";

const ImageCard = ({ image, onClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`image-card ${isLoaded ? "loaded" : ""}`}
      onClick={() => onClick(image)}
    >
      {isVisible && (
        <img
          src={image.url}
          alt={image.title}
          onLoad={() => setIsLoaded(true)}
        />
      )}
      <div className="image-overlay">
        <h3>{image.title}</h3>
        <span className="image-category">{image.category}</span>
      </div>
    </div>
  );
};

export default ImageCard;
