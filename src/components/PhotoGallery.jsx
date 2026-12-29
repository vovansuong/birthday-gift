import "./PhotoGallery.css";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { createPortal } from "react-dom";
const photos = [
  {
    id: 1,
    image: "/images/photo1.jpg",
    caption: "너의 예쁜 순간 ♡",
  },
  {
    id: 2,
    image: "/images/photo2.jpg",
    caption: "오래 기억하고 싶은 날",
  },
  {
    id: 3,
    image: "/images/photo3.jpg",
    caption: "언제나 빛나는 너",
  },
  {
    id: 4,
    image: "/images/photo4.jpg",
    caption: "소중한 추억 하나",
  },
];

function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  return (
    <section className="gallery-section" id="memories">
      <p className="gallery-eyebrow">A COLLECTION OF MEMORIES</p>

      <h2>너의 소중한 순간들</h2>

      <p className="gallery-description">
        사진 속 너의 순간들을 하나씩 모아봤어 ♡
      </p>

      <div className="photo-grid">
        {photos.map((photo, index) => (
          <ScrollReveal key={photo.id} delay={index * 0.12}>
            <div className="photo-card">
              <img
                src={photo.image}
                alt={photo.caption}
                onClick={() => setSelectedPhoto(photo)}
              />

              <p>{photo.caption}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {selectedPhoto &&
        createPortal(
          <div className="lightbox" onClick={() => setSelectedPhoto(null)}>
            <div
              className="lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="lightbox-close"
                onClick={() => setSelectedPhoto(null)}
              >
                ×
              </button>

              <img src={selectedPhoto.image} alt={selectedPhoto.caption} />

              <p>{selectedPhoto.caption}</p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default PhotoGallery;
