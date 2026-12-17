
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  CalendarDays,
  Newspaper,
  ChevronRight,
} from "lucide-react";

import NewsDetail from "../../components/NewsDetail/NewsDetail";

import "./News.css";

// =====================================
// CATEGORIES
// =====================================

const categories = [
  "All News",
  "Team News",
  "Match Reports",
  "Player Spotlight",
  "Club Activities",
];

// =====================================
// NEWS ARTICLES
// =====================================

const newsArticles = [
  {
    id: 1,
    category: "Match Reports",
    label: "MATCH UPDATE",
    date: "15 DEC 2026",
    title: "Getting Ready for Our Upcoming Matches",
    description:
      "The team is preparing for upcoming friendly matches with focus, commitment, and determination.",
    image: "/images/news/training.jpg",

    content: [
      "TPT United is preparing for upcoming friendly matches with focus, commitment, and determination.",

      "Our players continue to work hard during training sessions, improving their fitness, teamwork, and football skills.",

      "Every match is an opportunity to learn, grow, and represent our team with pride.",

      "We look forward to seeing our players give their best on the pitch."
    ],
  },

  {
    id: 2,
    category: "Team News",
    label: "TEAM MOMENTS",
    date: "12 DEC 2026",
    title: "Stronger Together, On and Off the Pitch",
    description:
      "Football brings us together through friendship, teamwork, and unforgettable memories.",
    image: "/images/news/team-moments.jpg",

    content: [
      "TPT United is more than just a football team. We are a family built on friendship, teamwork, and passion.",

      "Every training session and every match creates unforgettable memories for our players.",

      "Together, we support one another, celebrate our achievements, and continue building a stronger team.",

      "One team. One dream. United by football."
    ],
  },

  {
    id: 3,
    category: "Club Activities",
    label: "CLUB NEWS",
    date: "08 DEC 2026",
    title: "The Journey of TPT United Since 2012",
    description:
      "A journey built on friendship, passion, and a shared love for the beautiful game.",
    image: "/images/news/club-journey.jpg",

    content: [
      "Since 2012, TPT United has continued its journey through friendship, passion, and a shared love for football.",

      "Our journey is built on the commitment of our players and the support of our football community.",

      "We believe that football is more than a game. It brings people together and creates lifelong friendships.",

      "Thank you to everyone who has been part of the TPT United journey."
    ],
  },

  {
    id: 4,
    category: "Player Spotlight",
    label: "PLAYER SPOTLIGHT",
    date: "05 DEC 2026",
    title: "Meet the Players Behind TPT United",
    description:
      "Discover the players who bring energy, dedication, and passion to our football family.",
    image: "/images/team/team-photo.jpg",

    content: [
      "Our players are the heart of TPT United.",

      "Each player brings unique skills, dedication, and energy to the team.",

      "Through teamwork, discipline, and hard work, we continue to improve together.",

      "We are proud of every player who represents TPT United."
    ],
  },

  {
    id: 5,
    category: "Team News",
    label: "TRAINING",
    date: "02 DEC 2026",
    title: "Building Strength Through Team Training",
    description:
      "Every training session is another opportunity to improve, learn, and grow together.",
    image: "/images/team/team-01.jpg",

    content: [
      "Training is an important part of building a strong football team.",

      "Our players work together to improve their techniques, fitness, and understanding of the game.",

      "Every session helps us become more confident and prepared for future challenges.",

      "Hard work today creates a stronger team tomorrow."
    ],
  },

  {
    id: 6,
    category: "Match Reports",
    label: "MATCH DAY",
    date: "28 NOV 2026",
    title: "Another Day, Another Football Challenge",
    description:
      "Our players continue to challenge themselves and represent TPT United with pride.",
    image: "/images/news/featured-team.jpg",

    content: [
      "Every football match brings a new challenge and a new opportunity.",

      "Our players continue to show commitment, teamwork, and determination on the pitch.",

      "We are proud of the effort and passion shown by every member of our team.",

      "Together, we keep moving forward."
    ],
  },
];

// =====================================
// FEATURED NEWS
// =====================================

const featuredNews = {
  id: 7,
  category: "Team News",
  label: "TEAM NEWS",
  date: "17 DEC 2026",
  title: "TPT United Continues to Build Team Spirit",
  description:
    "Our players continue to develop their teamwork, discipline, and passion through regular football activities.",
  image: "/images/news/featured-team.jpg",

  content: [
    "TPT United is more than just a football team. We are a family built on teamwork, passion, discipline, and friendship.",

    "Our players continue to work hard during every training session and match. Together, we support one another, improve our skills, and build a stronger team.",

    "We believe that every training session is an opportunity to become better. Every match is an opportunity to show our passion and represent our club with pride.",

    "Thank you to everyone who supports TPT United. Your support motivates us to keep moving forward."
  ],
};

// =====================================
// NEWS PAGE
// =====================================

function News() {

  const [activeCategory, setActiveCategory] =
    useState("All News");

  const [selectedNews, setSelectedNews] =
    useState(null);

  // FILTER NEWS

  const filteredNews =
    activeCategory === "All News"
      ? newsArticles
      : newsArticles.filter(
          (article) =>
            article.category === activeCategory
        );

  // OPEN NEWS DETAIL

  const openNewsDetail = (article) => {
    setSelectedNews(article);
  };

  // CLOSE NEWS DETAIL

  const closeNewsDetail = () => {
    setSelectedNews(null);
  };

  return (
    <main className="news-page">

      {/* =================================
          HERO
      ================================= */}

      <section className="news-hero">

        <div className="news-hero-bg"></div>
        <div className="news-hero-overlay"></div>

        <div className="news-container news-hero-content">

          <div className="news-breadcrumb">
            <Link to="/">HOME</Link>
            <ChevronRight size={13} />
            <span>NEWS</span>
          </div>

          <span className="news-eyebrow">
            TPT UNITED / LATEST UPDATES
          </span>

          <h1>
            OUR LATEST
            <br />
            <span>NEWS & STORIES.</span>
          </h1>

          <p>
            Every story matters. Follow our journey,
            team updates, and moments on and off the pitch.
          </p>

          <div className="news-hero-bottom">

            <div>
              <Newspaper size={20} />
              <span>CLUB NEWS & UPDATES</span>
            </div>

            <span>EST. 2012</span>

          </div>

        </div>

      </section>

      {/* =================================
          FEATURED NEWS
      ================================= */}

      <section className="featured-section">

        <div className="news-container">

          <div className="news-section-heading">

            <div>
              <span className="news-eyebrow">
                EDITOR'S PICK
              </span>

              <h2>
                FEATURED <span>STORY.</span>
              </h2>
            </div>

            <span className="news-count">
              <strong>01</strong> / FEATURED
            </span>

          </div>

          <article className="featured-card">

            {/* FEATURED IMAGE */}

            <button
              type="button"
              className="featured-image"
              onClick={() =>
                openNewsDetail(featuredNews)
              }
              aria-label="Read featured news"
            >

              <img
                src={featuredNews.image}
                alt={featuredNews.title}
              />

              <span className="featured-image-label">
                FEATURED NEWS
              </span>

            </button>

            {/* FEATURED CONTENT */}

            <div className="featured-content">

              <span className="article-category">
                {featuredNews.label}
              </span>

              <div className="article-date">
                <CalendarDays size={15} />
                <span>{featuredNews.date}</span>
              </div>

              <h3>
                {featuredNews.title}
              </h3>

              <p>
                {featuredNews.description}
              </p>

              <button
                type="button"
                className="news-read-button"
                onClick={() =>
                  openNewsDetail(featuredNews)
                }
              >
                READ FULL STORY
                <ArrowUpRight size={17} />
              </button>

            </div>

          </article>

        </div>

      </section>

      {/* =================================
          LATEST NEWS
      ================================= */}

      <section className="latest-news-section">

        <div className="news-container">

          {/* CATEGORY FILTER */}

          <div className="category-area">

            <span className="category-title">
              BROWSE BY CATEGORY
            </span>

            <div className="category-list">

              {categories.map((category) => (

                <button
                  type="button"
                  key={category}
                  className={
                    activeCategory === category
                      ? "category-btn active"
                      : "category-btn"
                  }
                  onClick={() =>
                    setActiveCategory(category)
                  }
                >
                  {category}
                </button>

              ))}

            </div>

          </div>

          {/* LATEST HEADING */}

          <div className="latest-heading">

            <div>

              <span className="news-eyebrow">
                STAY CONNECTED
              </span>

              <h2>
                LATEST <span>UPDATES.</span>
              </h2>

              <p>
                Discover what's happening around TPT United.
              </p>

            </div>

            <span className="news-count">
              <strong>
                {String(filteredNews.length).padStart(2, "0")}
              </strong>{" "}
              ARTICLES
            </span>

          </div>

          {/* NEWS GRID */}

          <div className="news-grid">

            {filteredNews.map((article, index) => (

              <article
                className="news-card"
                key={article.id}
              >

                {/* IMAGE */}

                <button
                  type="button"
                  className="news-card-image"
                  onClick={() =>
                    openNewsDetail(article)
                  }
                  aria-label={`Read ${article.title}`}
                >

                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                  />

                  <span className="news-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </button>

                {/* CONTENT */}

                <div className="news-card-content">

                  <div className="news-card-meta">

                    <span>{article.label}</span>

                    <i></i>

                    <time>{article.date}</time>

                  </div>

                  <h3>
                    <button
                      type="button"
                      className="news-title-button"
                      onClick={() =>
                        openNewsDetail(article)
                      }
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p>
                    {article.description}
                  </p>

                  <button
                    type="button"
                    className="news-card-link"
                    onClick={() =>
                      openNewsDetail(article)
                    }
                  >
                    READ MORE
                    <ArrowUpRight size={16} />
                  </button>

                </div>

              </article>

            ))}

          </div>

          {/* EMPTY STATE */}

          {filteredNews.length === 0 && (

            <div className="news-empty">
              No news articles found.
            </div>

          )}

        </div>

      </section>

      {/* =================================
          CTA
      ================================= */}

      <section className="news-cta">

        <div className="news-cta-bg"></div>
        <div className="news-cta-overlay"></div>

        <div className="news-container news-cta-content">

          <div>

            <span className="news-eyebrow">
              ONE TEAM. ONE DREAM.
            </span>

            <h2>
              BE PART OF <span>OUR JOURNEY.</span>
            </h2>

            <p>
              Follow TPT United and share every moment with us.
            </p>

          </div>

          <Link
            to="/gallery"
            className="news-cta-button"
          >
            EXPLORE OUR GALLERY
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

      {/* =================================
          NEWS DETAIL MODAL
      ================================= */}

      {selectedNews && (

        <NewsDetail
          news={selectedNews}
          onClose={closeNewsDetail}
        />

      )}

    </main>
  );
}

export default News;
