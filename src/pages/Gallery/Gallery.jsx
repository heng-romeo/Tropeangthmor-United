
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
} from "lucide-react";

import "./Gallery.css";

const categories = [
  "ALL",
  "TEAM",
  "MATCHES",
  "TRAINING",
  "EVENTS",
];

const photos = [
  {
    id: 1,
    image: "/images/gallery/gallery-01.jpg",
    title: "The TPT United Family",
    category: "TEAM",
    date: "DECEMBER 2026",
    size: "large",
  },
  {
    id: 2,
    image: "/images/gallery/gallery-02.jpg",
    title: "Match Day Moments",
    category: "MATCHES",
    date: "DECEMBER 2026",
  },
  {
    id: 3,
    image: "/images/gallery/gallery-03.jpg",
    title: "Training Together",
    category: "TRAINING",
    date: "DECEMBER 2026",
  },
  {
    id: 4,
    image: "/images/gallery/gallery-04.jpg",
    title: "One Team One Dream",
    category: "TEAM",
    date: "NOVEMBER 2026",
  },
  {
    id: 5,
    image: "/images/gallery/gallery-05.jpg",
    title: "Football Memories",
    category: "MATCHES",
    date: "NOVEMBER 2026",
  },
  {
    id: 6,
    image: "/images/gallery/gallery-06.jpg",
    title: "Team Activities",
    category: "EVENTS",
    date: "NOVEMBER 2026",
  },
  {
    id: 7,
    image: "/images/gallery/gallery-07.jpg",
    title: "Together We Grow",
    category: "TEAM",
    date: "OCTOBER 2026",
  },
  {
    id: 8,
    image: "/images/gallery/gallery-08.jpg",
    title: "On The Pitch",
    category: "TRAINING",
    date: "OCTOBER 2026",
  },
  {
    id: 9,
    image: "/images/gallery/gallery-09.jpg",
    title: "Our Football Journey",
    category: "MATCHES",
    date: "OCTOBER 2026",
  },
];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const filteredPhotos =
    activeCategory === "ALL"
      ? photos
      : photos.filter(
          (photo) => photo.category === activeCategory
        );

  const currentIndex = selectedPhoto
    ? filteredPhotos.findIndex(
        (photo) => photo.id === selectedPhoto.id
      )
    : -1;

  const showNext = () => {
    const nextIndex = (currentIndex + 1) % filteredPhotos.length;
    setSelectedPhoto(filteredPhotos[nextIndex]);
  };

  const showPrevious = () => {
    const previousIndex =
      (currentIndex - 1 + filteredPhotos.length) %
      filteredPhotos.length;

    setSelectedPhoto(filteredPhotos[previousIndex]);
  };

  return (
    <main className="gallery-page">

      {/* HERO */}
      <section className="gallery-hero">
        <div className="gallery-hero-bg"></div>
        <div className="gallery-hero-overlay"></div>

        <div className="gallery-container gallery-hero-content">

          <div className="gallery-breadcrumb">
            <Link to="/">HOME</Link>
            <span>/</span>
            <span>GALLERY</span>
          </div>

          <span className="gallery-eyebrow">
            TPT UNITED / OUR MEMORIES
          </span>

          <h1>
            OUR GAME.
            <br />
            <span>OUR MOMENTS.</span>
          </h1>

          <p>
            Every picture tells a story.
            Explore the moments, memories, and passion
            that bring TPT United together.
          </p>

          <div className="gallery-hero-bottom">
            <div>
              <Camera size={19} />
              <span>CAPTURING OUR JOURNEY</span>
            </div>

            <span>EST. 2012</span>
          </div>

        </div>
      </section>

      {/* FEATURED PHOTO */}
      <section className="gallery-featured">
        <div className="gallery-container">

          <div className="gallery-heading">
            <div>
              <span className="gallery-eyebrow">
                OUR FOOTBALL FAMILY
              </span>

              <h2>
                BEHIND THE <span>GAME.</span>
              </h2>
            </div>

            <span className="gallery-counter">
              01 / FEATURED
            </span>
          </div>

          <div
            className="gallery-featured-card"
            onClick={() => setSelectedPhoto(photos[0])}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setSelectedPhoto(photos[0]);
              }
            }}
          >
            <img
              src={photos[0].image}
              alt={photos[0].title}
            />

            <div className="gallery-featured-overlay"></div>

            <div className="gallery-featured-text">
              <span>FEATURED MOMENT</span>
              <h3>ONE TEAM. ONE DREAM.</h3>
              <p>
                The memories that make us stronger together.
              </p>
            </div>

            <div className="gallery-featured-icon">
              <ArrowUpRight size={24} />
            </div>
          </div>

        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="gallery-collection">
        <div className="gallery-container">

          <div className="gallery-collection-heading">

            <div>
              <span className="gallery-eyebrow">
                EXPLORE OUR MOMENTS
              </span>

              <h2>
                THE <span>GALLERY.</span>
              </h2>

              <p>
                A collection of moments from our journey.
              </p>
            </div>

            <div className="gallery-total">
              <strong>
                {String(filteredPhotos.length).padStart(2, "0")}
              </strong>
              <span>PHOTOS</span>
            </div>

          </div>

          {/* FILTER */}
          <div className="gallery-filter">

            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "gallery-filter-btn active"
                    : "gallery-filter-btn"
                }
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedPhoto(null);
                }}
              >
                {category}
              </button>
            ))}

          </div>

          {/* PHOTO GRID */}
          <div className="gallery-grid">

            {filteredPhotos.map((photo, index) => (
              <button
                type="button"
                className={`gallery-item ${
                  photo.size === "large" ? "gallery-item-large" : ""
                }`}
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                aria-label={`View ${photo.title}`}
              >

                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                />

                <div className="gallery-item-overlay">

                  <div>
                    <span>{photo.category}</span>
                    <h3>{photo.title}</h3>
                    <small>{photo.date}</small>
                  </div>

                  <div className="gallery-item-icon">
                    <ArrowUpRight size={20} />
                  </div>

                </div>

                <span className="gallery-item-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </button>
            ))}

          </div>

          {filteredPhotos.length === 0 && (
            <p className="gallery-empty">
              No photos available.
            </p>
          )}

        </div>
      </section>

      {/* LIGHTBOX */}
      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedPhoto(null)}
        >

          <button
            className="lightbox-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
            />

            <div className="lightbox-caption">
              <div>
                <span>{selectedPhoto.category}</span>
                <h3>{selectedPhoto.title}</h3>
              </div>

              <span>{selectedPhoto.date}</span>
            </div>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>

        </div>
      )}

      {/* BOTTOM CTA */}
      <section className="gallery-cta">
        <div className="gallery-cta-bg"></div>
        <div className="gallery-cta-overlay"></div>

        <div className="gallery-container gallery-cta-content">

          <div>
            <span className="gallery-eyebrow">
              ONE CLUB. ONE FAMILY.
            </span>

            <h2>
              OUR STORY <span>CONTINUES.</span>
            </h2>

            <p>
              More memories. More passion. More football.
            </p>
          </div>

          <Link to="/matches" className="gallery-cta-button">
            EXPLORE MATCHES
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Gallery;
