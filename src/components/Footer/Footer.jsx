
import "./Footer.css";

const quickLinks = [
  "Home",
  "About",
  "Players",
  "Matches",
  "News",
  "Gallery",
];

const sponsors = [
  { number: "01", name: "VANSITH" },
  { number: "02", name: "SVL" },
  { number: "03", name: "KHNA VANNAK" },
  { number: "04", name: "PD & E" },

];

function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* CLUB INFORMATION */}
        <div className="footer-brand">

          <div className="footer-logo">
            <img
              src="/images/logo.png"
              alt="TPT United Logo"
            />

            <div>
              <h2>TPT UNITED</h2>
              <span>TROPEANGTHMOR UNITED</span>
            </div>
          </div>

          <p>
            TPT United is a passionate football team
            built on teamwork, discipline, and a shared
            love for the game.
          </p>

          {/* SOCIAL MEDIA */}
          <div className="footer-socials">

            <a
              href="https://web.facebook.com/TrpeangthmorUnited/photos"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              f
            </a>

            <a href="#" aria-label="Instagram">◎</a>

            <a href="#" aria-label="YouTube">▶</a>

            <a href="#" aria-label="TikTok">♪</a>

            <a
              href="https://t.me/henngzz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
            >
              ➤
            </a>

          </div>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">

          <h3>QUICK LINKS</h3>

          <div className="footer-line"></div>

          <ul>
            {quickLinks.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`}>
                  {link}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* OUR SPONSORS */}
        <div className="footer-sponsors">

          <h3>OUR SPONSORS</h3>

          <div className="footer-line"></div>

          <div className="sponsor-list">

            {sponsors.map((sponsor) => (

              <div
                className="sponsor-item"
                key={sponsor.number}
              >

                <span className="sponsor-number">
                  {sponsor.number}
                </span>

                <h4>{sponsor.name}</h4>

                <span className="sponsor-arrow">
                  ↗
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* CONTACT US */}
        <div className="footer-contact">

          <h3>CONTACT US</h3>

          <div className="footer-line"></div>

          <div className="contact-item">

            <span className="contact-icon">📍</span>

            <div>
              <small>OUR LOCATION</small>
              <p>Phnom Penh, Cambodia</p>
            </div>

          </div>

          <div className="contact-item">

            <span className="contact-icon">☎</span>

            <div>
              <small>PHONE NUMBER</small>
              <p>
                <a href="tel:+855969797660">
                  +855 96 979 7660
                </a>
              </p>
            </div>

          </div>

          <div className="contact-item">

            <span className="contact-icon">✉</span>

            <div>
              <small>EMAIL ADDRESS</small>
              <p>
                <a href="mailto:hengbemz092@gmail.com">
                  hengbemz092@gmail.com
                </a>
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} TPT United.
          All Rights Reserved.
        </p>

        <div className="footer-bottom-links">

          <a href="#privacy">Privacy Policy</a>

          <a href="#terms">Terms of Service</a>

          <a href="#sitemap">Sitemap</a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
