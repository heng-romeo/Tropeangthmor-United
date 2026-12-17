
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Players.css";

const players = [
  {
    id: 1,
    name: "Luffy",
    number: "24",
    position: "Super CB",
    image: "/images/players/player-01.jpg",
  },
  {
    id: 2,
    name: "SETHA",
    number: "07",
    position: "Super CF",
    image: "/images/players/player-02.jpg",
  },
  {
    id: 3,
    name: "Chhoun Ang",
    number: "95",
    position: "Super CB",
    image: "/images/players/player-03.jpg",
  },
  {
    id: 4,
    name: "Vong",
    number: "21",
    position: "Super CMF",
    image: "/images/players/player-04.jpg",
  },
];

function Players() {
  return (
    <section className="players-section" id="players">
      <div className="players-container">

        {/* Section Header */}
        <div className="players-header">
          <div>
            <span className="players-subtitle">
              THE TEAM BEHIND THE GAME
            </span>

            <h2>
              MEET OUR <span>PLAYERS</span>
            </h2>

            <p>
              Meet the players who represent our passion,
              teamwork, and dedication.
            </p>
          </div>

          <Link to="/players" className="players-view-all">
            View All Players
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Players Grid */}
        <div className="players-grid">
          {players.map((player) => (
            <article className="player-card" key={player.id}>

              <div className="player-image">
                <img
                  src={player.image}
                  alt={player.name}
                  loading="lazy"
                />

                <span className="player-number">
                  {player.number}
                </span>

                <div className="player-image-overlay"></div>
              </div>

              <div className="player-info">
                <span className="player-position">
                  {player.position}
                </span>

                <h3>{player.name}</h3>

                <div className="player-card-line"></div>
              </div>

            </article>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="players-bottom">
          <Link to="/players" className="players-button">
            Explore Full Squad
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Players;
