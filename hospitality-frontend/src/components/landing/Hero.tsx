import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section className="hero" ref={heroRef}>
      <motion.div
        className="hero-background"
        style={{ scale: imageScale }}
      />

      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        style={{ y: textY, opacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="hero-eyebrow"
        >
          Exceptional stays · Thoughtfully curated
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.15,
            duration: 1.15,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          Stay beyond
          <br />
          <em>ordinary.</em>
        </motion.h1>

        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <p>
            Discover refined spaces, effortless reservations,
            <br />
            and hospitality designed around you.
          </p>

          <a href="#rooms" className="explore">
            <span>Explore</span>
            <ArrowDown size={17} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}