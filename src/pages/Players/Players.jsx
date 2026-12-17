
import { ArrowUpRight, Users } from "lucide-react";
import { Link } from "react-router-dom";
import "./Players.css";

const players = [
  {
    id: 1,
    number: "01",
    name: "PLAYER NAME",
    position: "FORWARD",
    image: "/images/players/player-01.jpg",
  },
  {
    id: 2,
    number: "02",
    name: "PLAYER NAME",
    position: "MIDFIELDER",
    image: "/images/players/player-02.jpg",
  },
  {
    id: 3,
    number: "03",
    name: "PLAYER NAME",
    position: "DEFENDER",
    image: "/images/players/player-03.jpg",
  },
  {
    id: 4,
    number: "04",
    name: "PLAYER NAME",
    position: "GOALKEEPER",
    image: "/images/players/player-04.jpg",
  },
];

function Players() {
  return (
    <main className="players-page">

      {/* PAGE HERO */}
      <section className="players-hero">
        <div className="players-container">

          <span className="players-label">
            <Users size={16} />
            THE SQUAD
          </span>

          <h1>
            OUR <span>PLAYERS.</span>
          </h1>

          <p>
            Meet the players who represent the pride,
            passion, and spirit of TPT United.
          </p>

          <div className="players-hero-bottom">
            <span>ONE TEAM. ONE DREAM.</span>
            <span>ESTABLISHED 2012</span>
          </div>

        </div>
      </section>

      {/* SQUAD SECTION */}
      <section className="players-section">

        <div className="players-container">

          <div className="players-heading">

            <div>
              <span className="players-label">
                MEET THE TEAM
              </span>

              <h2>
                THE <span>SQUAD.</span>
              </h2>

              <p>
                Every player. One united family.
              </p>
            </div>

            <div className="squad-count">
              <strong>{players.length.toString().padStart(2, "0")}</strong>
              <span>PLAYERS</span>
            </div>

          </div>

          {/* PLAYER GRID */}
          <div className="players-grid">

            {players.map((player) => (
              <article
                className="player-card"
                key={player.id}
              >

                <div className="player-image">

                  <img
                    src={player.image}
                    alt={player.name}
                    loading="lazy"
                  />

                  <span className="player-number">
                    {player.number}
                  </span>

                  <div className="player-image-overlay">
                    <span>TPT UNITED</span>
                  </div>

                </div>

                <div className="player-info">

                  <span className="player-position">
                    {player.position}
                  </span>

                  <h3>{player.name}</h3>

                  <div className="player-info-bottom">
                    <span>PLAYER PROFILE</span>
                    <ArrowUpRight size={18} />
                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* TEAM CTA */}
      <section className="players-cta">

        <div className="players-container">

          <span className="players-label">
            ONE CLUB. ONE FAMILY.
          </span>

          <h2>
            TOGETHER WE ARE
            <br />
            <span>TPT UNITED.</span>
          </h2>

          <p>
            United by football. Driven by passion.
          </p>

          <Link to="/gallery" className="players-button">
            EXPLORE OUR MOMENTS
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Players;
