import { ArrowUpRight, Users, Maximize2 } from "lucide-react";
import { motion } from "framer-motion";

const rooms = [
  {
    name: "The Aurelis Suite",
    type: "Signature Suite",
    price: "₹12,500",
    image: "/images/room1.jpg",
    guests: "2 Guests",
    size: "62 m²",
  },
  {
    name: "Serene King",
    type: "Deluxe Room",
    price: "₹8,900",
    image: "/images/room2.jpg",
    guests: "2 Guests",
    size: "48 m²",
  },
  {
    name: "Horizon Residence",
    type: "Premium Residence",
    price: "₹16,800",
    image: "/images/room3.jpg",
    guests: "4 Guests",
    size: "85 m²",
  },
];

export default function FeaturedRooms() {
  return (
    <section className="rooms-section" id="rooms">
      <div className="section-heading">
        <div>
          <p className="section-label">02 — Our spaces</p>
          <h2>
            Find your place
            <br />
            <em>to unwind.</em>
          </h2>
        </div>

        <p>
          Thoughtfully designed rooms where natural textures,
          quiet luxury and modern comfort come together.
        </p>
      </div>

      <div className="rooms-grid">
        {rooms.map((room, index) => (
          <motion.article
            className={`room-card room-${index + 1}`}
            key={room.name}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            <div className="room-image">
              <img src={room.image} alt={room.name} />

              <div className="room-arrow">
                <ArrowUpRight size={20} />
              </div>

              <span className="room-type">{room.type}</span>
            </div>

            <div className="room-info">
              <div>
                <h3>{room.name}</h3>

                <div className="room-meta">
                  <span><Users size={13} /> {room.guests}</span>
                  <span><Maximize2 size={13} /> {room.size}</span>
                </div>
              </div>

              <div className="room-price">
                <strong>{room.price}</strong>
                <span>/ night</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}