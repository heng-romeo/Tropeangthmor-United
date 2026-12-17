
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import newsData from "../../data/newsData.js";
import NewsDetail from "../NewsDetail/NewsDetail";

import "./News.css";

function News() {
  const [selectedNews, setSelectedNews] = useState(null);

  return (
    <section className="news-section" id="news">
      <div className="news-container">

        {/* HEADER */}
        <div className="news-heading">
          <div>
            <span>STAY CONNECTED</span>

            <h2>
              LATEST <strong>NEWS</strong>
            </h2>

            <p>
              Latest updates, stories and moments from our team.
            </p>
          </div>

          <Link to="/news" className="news-view-all">
            View All News
            <ArrowUpRight size={19} />
          </Link>
        </div>

        {/* NEWS GRID */}
        <div className="news-grid">
          {newsData.slice(0, 3).map((item) => (
            <article className="news-card" key={item.id}>

              {/* IMAGE */}
              <div className="news-image">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              {/* CONTENT */}
              <div className="news-content">
                <div className="news-meta">
                  <span>{item.category}</span>
                  <small>{item.date}</small>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <button
                  type="button"
                  className="news-read-more"
                  onClick={() => setSelectedNews(item)}
                >
                  Read More
                  <ArrowRight size={18} />
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* NEWS DETAIL MODAL */}
      {selectedNews && (
        <NewsDetail
          news={selectedNews}
          onClose={() => setSelectedNews(null)}
        />
      )}

    </section>
  );
}

export default News;
