
import { useEffect } from "react";
import {
  X,
  CalendarDays,
  ArrowUpRight,
  Share2,
} from "lucide-react";

import "./NewsDetail.css";

function NewsDetail({ news, onClose }) {

  useEffect(() => {
    if (!news) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [news, onClose]);

  if (!news) return null;

  const handleShare = async () => {
    const shareData = {
      title: news.title,
      text: news.description,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `${news.title}\n${window.location.href}`
        );
        alert("News link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Share failed:", error);
      }
    }
  };

  return (
    <div
      className="news-detail-overlay"
      onClick={onClose}
    >
      <article
        className="news-detail-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-detail-title"
      >

        {/* CLOSE BUTTON */}
        <button
          className="news-detail-close"
          onClick={onClose}
          aria-label="Close news"
        >
          <X size={23} />
        </button>

        {/* HERO IMAGE */}
        <div className="news-detail-image">
          <img
            src={news.image}
            alt={news.title}
          />

          <span className="news-detail-image-label">
            TPT UNITED NEWS
          </span>
        </div>

        {/* ARTICLE CONTENT */}
        <div className="news-detail-content">

          <div className="news-detail-meta">

            <span className="news-detail-category">
              {news.category}
            </span>

            <span className="news-detail-date">
              <CalendarDays size={16} />
              {news.date}
            </span>

          </div>

          <h2 id="news-detail-title">
            {news.title}
          </h2>

          <p className="news-detail-description">
            {news.description}
          </p>

          <div className="news-detail-divider"></div>

          {/* FULL ARTICLE */}
          <div className="news-detail-body">
            {news.content?.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* ARTICLE FOOTER */}
          <div className="news-detail-footer">

            <div className="news-detail-brand">
              <strong>TPT UNITED</strong>
              <span>ONE TEAM. ONE DREAM.</span>
            </div>

            <button
              className="news-detail-share"
              onClick={handleShare}
            >
              <Share2 size={17} />
              SHARE STORY
              <ArrowUpRight size={16} />
            </button>

          </div>

        </div>

      </article>
    </div>
  );
}

export default NewsDetail;
