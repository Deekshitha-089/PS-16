import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >
      <a className="brand" href="#">
        AURELIS
      </a>

      <div className="nav-links">
        <a href="#rooms">Rooms</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <button className="menu-button" aria-label="Open menu">
          <Menu size={20} />
        </button>
        <button className="book-button">Book your stay</button>
      </div>
    </motion.nav>
  );
}