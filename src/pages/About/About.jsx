
import {
  Users,
  ShieldCheck,
  Target,
  Heart,
  Trophy,
  ArrowUpRight,
  Flag,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./About.css";

const values = [
  {
    icon: Users,
    number: "01",
    title: "TEAMWORK",
    description:
      "Stronger together. We believe success comes from supporting and trusting each other.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "DISCIPLINE",
    description:
      "Respect the game. We stay committed, focused, and responsible on and off the pitch.",
  },
  {
    icon: Heart,
    number: "03",
    title: "PASSION",
    description:
      "Play with heart. Football is more than a game. It is our shared passion.",
  },
];

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-container">
          <span className="about-label">
            GET TO KNOW OUR CLUB
          </span>

          <h1>
            MORE THAN
            <br />
            JUST A <span>TEAM.</span>
          </h1>

          <p>
            One Team. One Dream.
            <br />
            The story, passion, and spirit behind TPT United.
          </p>

          <div className="about-hero-info">
            <span>ESTABLISHED 2012</span>
            <span>PHNOM PENH, CAMBODIA</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-section">
        <div className="about-container story-grid">

          <div className="story-image">
            <img
              src="/images/team/team-01.jpg"
              alt="TPT United Football Team"
            />
          </div>

          <div className="story-content">

            <span className="about-label">OUR STORY</span>

            <h2>
              BUILT ON
              <br />
              <span>PASSION.</span>
              <br />
              UNITED BY FOOTBALL.
            </h2>

            <p>
              Tropeangthmor United, known as TPT United,
              is a football team established in 2012.
              Our team is built around friendship,
              teamwork, discipline, and a shared love
              for the beautiful game.
            </p>

            <p>
              Through every training session and every
              match, we continue to grow together,
              challenge ourselves, and create unforgettable
              memories on and off the pitch.
            </p>

            <div className="story-highlight">
              <Flag size={23} />

              <div>
                <strong>ESTABLISHED IN 2012</strong>
                <span>A JOURNEY BUILT TOGETHER</span>
              </div>
            </div>

            <Link to="/players" className="about-button">
              MEET OUR TEAM
              <ArrowUpRight size={18} />
            </Link>

          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="about-section about-dark-section">
        <div className="about-container">

          <div className="section-heading">
            <span className="about-label">WHAT DRIVES US</span>

            <h2>
              OUR MISSION <span>& VISION.</span>
            </h2>

            <p>
              Our purpose goes beyond the football pitch.
            </p>
          </div>

          <div className="purpose-grid">

            <article className="purpose-card">
              <div className="purpose-icon">
                <Target size={25} />
              </div>

              <span>01 / OUR MISSION</span>

              <h3>OUR MISSION</h3>

              <p>
                To build a strong football community
                through teamwork, discipline, friendship,
                and continuous improvement.
              </p>
            </article>

            <article className="purpose-card">
              <div className="purpose-icon">
                <Trophy size={25} />
              </div>

              <span>02 / OUR VISION</span>

              <h3>OUR VISION</h3>

              <p>
                To keep growing as a united football team,
                inspire future players, and create a
                lasting legacy through the game.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-section">
        <div className="about-container">

          <div className="section-heading">
            <span className="about-label">
              WHAT WE BELIEVE IN
            </span>

            <h2>
              OUR CORE <span>VALUES.</span>
            </h2>

            <p>
              The principles that make TPT United who we are.
            </p>
          </div>

          <div className="values-grid">

            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  className="value-card"
                  key={value.number}
                >
                  <div className="value-top">
                    <span>{value.number}</span>
                    <Icon size={25} />
                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                  <div className="value-bottom"></div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* CLUB IDENTITY */}
      <section className="about-section identity-section">
        <div className="about-container identity-grid">

          <div className="identity-text">

            <span className="about-label">OUR IDENTITY</span>

            <h2>
              ONE CLUB.
              <br />
              <span>ONE FAMILY.</span>
            </h2>

            <p>
              Every player matters. Every effort counts.
              Together, we represent the spirit and pride
              of Tropeangthmor United.
            </p>

            <Link to="/gallery" className="about-text-link">
              EXPLORE OUR MOMENTS
              <ArrowUpRight size={18} />
            </Link>

          </div>

          <div className="identity-badge">
            <div className="identity-circle">

              <img
                src="/images/team/logo.png"
                alt="TPT United Logo"
              />

              <h3>TPT UNITED</h3>

              <span>2012</span>

            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-cta">
        <div className="about-container">

          <span className="about-label">
            BE PART OF OUR JOURNEY
          </span>

          <h2>
            THIS IS <span>TPT UNITED.</span>
          </h2>

          <p>
            One Team. One Dream. One United Family.
          </p>

          <Link to="/players" className="about-button">
            EXPLORE OUR SQUAD
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default About;
