import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <motion.div
        className="experience-image"
        initial={{ clipPath: "inset(15% 15% 15% 15%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src="/images/experience.jpg" alt="Hospitality experience" />
      </motion.div>

      <div className="experience-content">
        <p className="section-label light-label">
          03 — The experience
        </p>

        <h2>
          More than
          <br />
          <em>a place to stay.</em>
        </h2>

        <p className="experience-copy">
          From slow mornings beside the water to intimate dining
          after sunset, Aurelis brings together spaces and experiences
          created for moments worth remembering.
        </p>

        <button className="discover-button">
          Discover our story
          <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  );
}