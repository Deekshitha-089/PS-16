import {
  Waves,
  Utensils,
  Dumbbell,
  Wifi,
  Coffee,
  Sparkles,
} from "lucide-react";

const amenities = [
  { icon: Waves, name: "Infinity Pool", number: "01" },
  { icon: Utensils, name: "Fine Dining", number: "02" },
  { icon: Sparkles, name: "Wellness & Spa", number: "03" },
  { icon: Dumbbell, name: "Fitness Studio", number: "04" },
  { icon: Coffee, name: "Private Lounge", number: "05" },
  { icon: Wifi, name: "Seamless Connectivity", number: "06" },
];

export default function Amenities() {
  return (
    <section className="amenities-section">
      <div className="amenities-heading">
        <p className="section-label">04 — Everything you need</p>

        <h2>
          Designed for
          <br />
          <em>effortless living.</em>
        </h2>
      </div>

      <div className="amenities-list">
        {amenities.map(({ icon: Icon, name, number }) => (
          <div className="amenity" key={name}>
            <span>{number}</span>

            <Icon size={25} strokeWidth={1.4} />

            <h3>{name}</h3>

            <span className="amenity-arrow">↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}