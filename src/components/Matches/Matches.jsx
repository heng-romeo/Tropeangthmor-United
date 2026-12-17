
import "./Matches.css";

const matches = [
  {
    date: "28 DEC 2026",
    time: "7:00 PM",
    home: "TPT UNITED",
    away: "OPPONENT FC",
    competition: "FRIENDLY MATCH",
    status: "UPCOMING",
  },
  {
    date: "04 JAN 2027",
    time: "6:30 PM",
    home: "TPT UNITED",
    away: "UNITED FC",
    competition: "LEAGUE MATCH",
    status: "UPCOMING",
  },
];

function Matches() {
  return (
    <section className="matches-section" id="matches">
      <div className="matches-container">

        <div className="matches-heading">
          <div>
            <span className="section-label">
              ON THE PITCH
            </span>
            <h2>
              UPCOMING <span>MATCHES</span>
            </h2>
            <p>
              Follow our upcoming fixtures and support our team.
            </p>
          </div>
        </div>

        <div className="matches-list">
          {matches.map((match, index) => (
            <div className="match-card" key={index}>

              <div className="match-date">
                <span>{match.date}</span>
                <small>{match.time}</small>
              </div>

              <div className="match-teams">
                <div className="match-team">
                  <strong>{match.home}</strong>
                </div>

                <span className="match-vs">VS</span>

                <div className="match-team">
                  <strong>{match.away}</strong>
                </div>
              </div>

              <div className="match-info">
                <span>{match.competition}</span>
                <small>{match.status}</small>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Matches;
