import { useState, useMemo } from "react";
import FilterBar from "./FilterBar";
import ImageCard from "./ImageCard";
import Lightbox from "./Lightbox";
import imageData from "../data/images";
import "./Gallery.css";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = useMemo(() => {
    const unique = [...new Set(imageData.map((img) => img.category))];
    return ["All", ...unique];
  }, []);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return imageData;
    return imageData.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="gallery-container">
      <header className="gallery-header">
        <h1>Interactive Image Gallery</h1>
        <p>Explore beautiful images with filtering and animations</p>
      </header>

      <FilterBar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="gallery-grid">
        {filteredImages.map((image) => (
          <ImageCard key={image.id} image={image} onClick={setSelectedImage} />
        ))}
      </div>

      {selectedImage && (
        <Lightbox
          image={selectedImage}
          images={filteredImages}
          onClose={() => setSelectedImage(null)}
          onNavigate={setSelectedImage}
        />
      )}
    </div>
  );
};

export default Gallery;
