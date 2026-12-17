
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-overlay"></div>

      <div className="hero-container">
        <div className="hero-content">

          <span className="hero-subtitle">
            TROPEANGTHMOR UNITED
          </span>

          <h1>
            TPT <span>UNITED</span>
          </h1>

          <h2>ONE TEAM. ONE DREAM.</h2>

          <p>
            Tropeangthmor United (TPT United) is a football
            team built on teamwork, discipline, and passion
            for the game.
          </p>

          <div className="hero-buttons">

            {/* Gallery Page */}
            <Link to="/gallery" className="hero-btn primary-btn">
              <Play size={17} fill="currentColor" />
              Watch Highlights
            </Link>

            {/* Players Page */}
            <Link to="/players" className="hero-btn secondary-btn">
              Our Team
              <ArrowRight size={17} />
            </Link>

          </div>
        </div>
      </div>

      <div className="hero-bottom-line"></div>

    </section>
  );
}

export default Hero;
