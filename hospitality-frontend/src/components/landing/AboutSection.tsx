import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-left">
        <p className="section-label">05 — Intelligent hospitality</p>

        <h2>
          Hospitality,
          <br />
          <em>reimagined.</em>
        </h2>
      </div>

      <motion.div
        className="about-right"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <p className="about-main">
          A modern reservation experience powered by intelligent room
          availability and seamless inventory management.
        </p>

        <p className="about-small">
          Our platform connects guests with available spaces while giving
          hospitality teams a clear, real-time view of room inventory,
          reservations and occupancy.
        </p>

        <div className="stats">
          <div>
            <strong>24/7</strong>
            <span>Booking access</span>
          </div>

          <div>
            <strong>Real-time</strong>
            <span>Room availability</span>
          </div>

          <div>
            <strong>01</strong>
            <span>Unified platform</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}