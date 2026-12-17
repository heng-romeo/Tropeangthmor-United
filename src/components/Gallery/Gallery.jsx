
import { useState } from "react";
import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Images,
} from "lucide-react";

import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    image: "/images/gallery/new/team-new.jpg",
    title: "Our United Family",
    category: "TEAM",
    date: "17 DEC 2026",
  },
  {
    id: 2,
    image: "/images/gallery/new/match-news.jpg",
    title: "Match Day Moments",
    category: "MATCHES",
    date: "12 DEC 2026",
  },
  {
    id: 3,
    image: "/images/gallery/new/club-news.jpg",
    title: "Together We Play",
    category: "TEAM",
    date: "01 DEC 2026",
  },
  {
    id: 4,
    image: "/images/gallery/new/training.jpg",
    title: "Training Session",
    category: "TRAINING",
    date: "28 NOV 2026",
  },
  {
    id: 5,
    image: "/images/gallery/new/football.jpg",
    title: "The Beautiful Game",
    category: "MATCHES",
    date: "25 NOV 2026",
  },
];

const filters = ["ALL", "TEAM", "MATCHES", "TRAINING"];

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeFilter === "ALL"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeFilter
        );

  const showNext = () => {
    setSelectedImage((current) =>
      (current + 1) % filteredImages.length
    );
  };

  const showPrevious = () => {
    setSelectedImage((current) =>
      (current - 1 + filteredImages.length) %
      filteredImages.length
    );
  };

  return (
    <main className="gallery-page">

      {/* HERO */}
      <section className="gallery-hero">
        <div className="gallery-container">

          <div className="gallery-breadcrumb">
            <span>TPT UNITED</span>
            <span>/</span>
            <span>GALLERY</span>
          </div>

          <div className="gallery-hero-content">
            <div>
              <span className="gallery-eyebrow">
                <span className="gallery-dot"></span>
                CAPTURING OUR JOURNEY
              </span>

              <h1>
                OUR <span>MOMENTS.</span>
                <br />
                OUR <span>MEMORIES.</span>
              </h1>

              <p>
                Every picture tells a story.
                Explore the passion, friendship,
                and unforgettable moments of TPT United.
              </p>
            </div>

            <div className="gallery-hero-side">
              <Camera size={35} />
              <strong>OUR STORY</strong>
              <span>ONE TEAM. ONE DREAM.</span>
            </div>
          </div>

          <div className="gallery-hero-bottom">
            <span>EST. 2012</span>
            <span>PHNOM PENH, CAMBODIA</span>
          </div>

        </div>
      </section>

      {/* GALLERY CONTENT */}
      <section className="gallery-main">
        <div className="gallery-container">

          {/* SECTION HEADER */}
          <div className="gallery-section-heading">

            <div>
              <span className="gallery-eyebrow">
                <span className="gallery-dot"></span>
                EXPLORE OUR PHOTOS
              </span>

              <h2>
                THE CLUB <span>GALLERY.</span>
              </h2>

              <p>
                Moments that bring our football family together.
              </p>
            </div>

            <div className="gallery-total">
              <Images size={23} />
              <div>
                <strong>{filteredImages.length}</strong>
                <span>PHOTOS</span>
              </div>
            </div>

          </div>

          {/* FILTERS */}
          <div className="gallery-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => {
                  setActiveFilter(filter);
                  setSelectedImage(null);
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* PHOTO GRID */}
          <div className="gallery-grid">
            {filteredImages.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={`gallery-card gallery-card-${index % 5}`}
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="gallery-card-overlay">

                  <div>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <small>{item.date}</small>
                  </div>

                  <div className="gallery-card-icon">
                    <ArrowUpRight size={21} />
                  </div>

                </div>
              </button>
            ))}
          </div>

          {/* EMPTY STATE */}
          {filteredImages.length === 0 && (
            <div className="gallery-empty">
              No photos found.
            </div>
          )}

        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="gallery-banner">
        <div className="gallery-container gallery-banner-content">

          <div>
            <span>MORE THAN JUST FOOTBALL</span>
            <h2>
              ONE CLUB. <strong>ONE FAMILY.</strong>
            </h2>
            <p>
              Together we create memories that last forever.
            </p>
          </div>

          <div className="gallery-banner-icon">
            <Camera size={40} />
          </div>

        </div>
      </section>

      {/* LIGHTBOX */}
      {selectedImage !== null && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="gallery-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X size={25} />
          </button>

          {filteredImages.length > 1 && (
            <button
              className="gallery-lightbox-nav prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>
          )}

          <div
            className="gallery-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={filteredImages[selectedImage].image}
              alt={filteredImages[selectedImage].title}
            />

            <div className="gallery-lightbox-info">
              <div>
                <span>
                  {filteredImages[selectedImage].category}
                </span>
                <h3>
                  {filteredImages[selectedImage].title}
                </h3>
              </div>

              <p>
                {String(selectedImage + 1).padStart(2, "0")}
                {" / "}
                {String(filteredImages.length).padStart(2, "0")}
              </p>
            </div>

          </div>

          {filteredImages.length > 1 && (
            <button
              className="gallery-lightbox-nav next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>
          )}

        </div>
      )}

    </main>
  );
}

export default Gallery;
