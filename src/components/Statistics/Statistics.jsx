
import {
  Users,
  CalendarDays,
  Trophy,
  Goal
} from "lucide-react";

import "./Statistics.css";

const statistics = [
  {
    icon: Users,
    number: "30+",
    label: "Players",
  },
  {
    icon: CalendarDays,
    number: "82+",
    label: "Matches",
  },
  {
    icon: Trophy,
    number: "07",
    label: "Wins",
  },
  {
    icon: Goal,
    number: "500+",
    label: "Goals",
  },
];

function Statistics() {
  return (
    <section className="statistics-section">
      <div className="statistics-container">

        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={index}>
              <div className="stat-icon">
                <Icon size={38} strokeWidth={1.8} />
              </div>

              <div className="stat-info">
                <h2>{item.number}</h2>
                <p>{item.label}</p>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default Statistics;
