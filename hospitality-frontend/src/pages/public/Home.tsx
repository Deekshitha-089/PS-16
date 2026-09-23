import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/landing/Hero";
import BookingBar from "../../components/landing/BookingBar";
import FeaturedRooms from "../../components/landing/FeaturedRooms";
import ExperienceSection from "../../components/landing/ExperienceSection";
import Amenities from "../../components/landing/Amenities";
import AboutSection from "../../components/landing/AboutSection";
import Footer from "../../components/landing/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BookingBar />

      <section className="intro">
        <p className="section-label">01 — Discover Aurelis</p>

        <h2>
          Spaces designed around
          <br />
          <em>the way you stay.</em>
        </h2>

        <p className="intro-description">
          A modern hospitality experience combining refined spaces,
          intelligent reservations and effortless room discovery.
        </p>
      </section>

      <FeaturedRooms />
      <ExperienceSection />
      <Amenities />
      <AboutSection />
      <Footer />
    </>
  );
}