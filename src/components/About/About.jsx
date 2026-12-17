
import {
  ArrowUpRight,
  ShieldCheck,
  Users,
  Target,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Team Image */}
        <div className="about-image">
          <img
            src="/images/team/team-photo.jpg"
            alt="TPT United Football Team"
          />

          <div className="about-image-label">
            <span>TPT</span>
            <p>UNITED FAMILY</p>
          </div>
        </div>

        {/* About Content */}
        <div className="about-content">

          <span className="about-subtitle">
            ABOUT OUR CLUB
          </span>

          <h2>
            MORE THAN
            <br />
            JUST A <span>TEAM.</span>
          </h2>

          <p className="about-description">
            Tropeangthmor United is more than just a football team.
            We are a family built on teamwork, passion, discipline,
            and the love of football.
          </p>

          <p className="about-description">
            Together, we work hard, support each other, and strive
            to become better both on and off the pitch.
          </p>

          {/* Team Values */}
          <div className="about-values">

            <div className="about-value">
              <div className="value-icon">
                <Users size={22} />
              </div>
              <div>
                <h3>Teamwork</h3>
                <p>Stronger Together</p>
              </div>
            </div>

            <div className="about-value">
              <div className="value-icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3>Discipline</h3>
                <p>Respect the Game</p>
              </div>
            </div>

            <div className="about-value">
              <div className="value-icon">
                <Target size={22} />
              </div>
              <div>
                <h3>Passion</h3>
                <p>Play with Heart</p>
              </div>
            </div>

          </div>

          {/* Players Page Link */}
          <Link to="/players" className="about-btn">
            Meet Our Players
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </div>
    </section>
  );
}

export default About;
