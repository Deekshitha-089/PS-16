import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <>
      <section className="final-cta">
        <div className="cta-overlay" />

        <div className="cta-content">
          <p>YOUR NEXT STAY AWAITS</p>

          <h2>
            Find somewhere
            <br />
            <em>unforgettable.</em>
          </h2>

          <button>
            Explore rooms
            <ArrowUpRight size={17} />
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <h2>AURELIS</h2>
          <p>Hospitality, intelligently managed.</p>
        </div>

        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <a href="#rooms">Rooms</a>
            <a href="#experience">Experiences</a>
            <a href="#about">About</a>
          </div>

          <div>
            <span>ACCOUNT</span>
            <a href="#">Login</a>
            <a href="#">Reservations</a>
            <a href="#">Profile</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Aurelis Hospitality</span>
          <span>Inventory & Reservation Platform</span>
        </div>
      </footer>
    </>
  );
}