
import {
  CalendarDays,
  Clock,
  MapPin,
  Shield,
  ArrowUpRight,
} from "lucide-react";

import "./Matches.css";

const matches = [
  {
    id: 1,
    type: "FRIENDLY MATCH",
    status: "UPCOMING",
    day: "20",
    month: "DEC",
    year: "2026",
    homeTeam: "TPT UNITED",
    awayTeam: "OPPONENT FC",
    date: "20 DEC 2026",
    time: "7:00 PM",
    location: "speed soccer Stadium",
  },
  {
    id: 2,
    type: "FRIENDLY MATCH",
    status: "UPCOMING",
    day: "27",
    month: "DEC",
    year: "2026",
    homeTeam: "TPT UNITED",
    awayTeam: "UNITED FC",
    date: "27 DEC 2026",
    time: "7:00 PM",
    location: "speed soccer Stadium",
  },
];

function Matches() {
  return (
    <main className="matches-page">

      {/* PAGE HERO */}
      <section className="matches-hero">
        <div className="matches-container">
          <span className="matches-eyebrow">
            TPT UNITED / FIXTURES
          </span>

          <h1>
            OUR <span>MATCHES.</span>
          </h1>

          <p>
            Every match tells a story. Every game brings us together.
          </p>
        </div>
      </section>

      {/* FIXTURES */}
      <section className="fixtures-section">
        <div className="matches-container">

          <div className="fixtures-heading">
            <div>
              <span className="section-label">
                UPCOMING FIXTURES
              </span>

              <h2>
                MATCH <span>SCHEDULE</span>
              </h2>
            </div>

            <div className="fixtures-total">
              <strong>{matches.length}</strong>
              <span>MATCHES</span>
            </div>
          </div>

          {/* MATCH CARDS */}
          <div className="fixtures-grid">

            {matches.map((match) => (
              <article className="fixture-card" key={match.id}>

                {/* CARD HEADER */}
                <div className="fixture-header">

                  <div className="fixture-category">
                    <span className="category-dot"></span>
                    {match.type}
                  </div>

                  <span className="fixture-status">
                    {match.status}
                  </span>

                </div>

                {/* DATE */}
                <div className="fixture-date">

                  <div className="date-number">
                    {match.day}
                  </div>

                  <div className="date-details">
                    <strong>{match.month}</strong>
                    <span>{match.year}</span>
                  </div>

                  <div className="date-decoration">
                    <CalendarDays size={25} />
                  </div>

                </div>

                {/* TEAMS */}
                <div className="fixture-teams">

                  {/* HOME TEAM */}
                  <div className="fixture-team">

                    <div className="fixture-logo home-logo">
                      <img
                        src="/images/logo.png"
                        alt="TPT United Logo"
                      />
                    </div>

                    <h3>{match.homeTeam}</h3>

                    <span className="team-label">
                      HOME
                    </span>

                  </div>

                  {/* VS */}
                  <div className="fixture-vs">
                    <span>VS</span>
                    <div className="vs-line"></div>
                  </div>

                  {/* AWAY TEAM */}
                  <div className="fixture-team">

                    <div className="fixture-logo away-logo">
                      <Shield size={42} strokeWidth={1.5} />
                    </div>

                    <h3>{match.awayTeam}</h3>

                    <span className="team-label">
                      AWAY
                    </span>

                  </div>

                </div>

                {/* MATCH INFORMATION */}
                <div className="fixture-footer">

                  <div className="fixture-info">

                    <div className="fixture-info-item">
                      <CalendarDays size={19} />
                      <span>{match.date}</span>
                    </div>

                    <div className="fixture-info-item">
                      <Clock size={19} />
                      <span>{match.time}</span>
                    </div>

                    <div className="fixture-info-item">
                      <MapPin size={19} />
                      <span>{match.location}</span>
                    </div>

                  </div>

                  <div className="fixture-number">
                    <span>MATCH</span>
                    <strong>
                      {String(match.id).padStart(2, "0")}
                    </strong>
                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="matches-banner">
        <div className="matches-container banner-content">

          <div>
            <span>ONE TEAM. ONE DREAM.</span>
            <h2>
              UNITED BY <strong>FOOTBALL.</strong>
            </h2>
          </div>

          <a href="/players" className="matches-banner-link">
            MEET OUR TEAM
            <ArrowUpRight size={19} />
          </a>

        </div>
      </section>

    </main>
  );
}

export default Matches;
