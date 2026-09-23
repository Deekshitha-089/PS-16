import { CalendarDays, Check, Home, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { rooms } from "../../data/rooms";

export default function Confirmation() {
  const { id } = useParams();
  const room = rooms.find((r) => r.id === Number(id));

  if (!room) return <div>Room not found</div>;

  return (
    <main className="confirmation-page">
      <Link to="/" className="confirmation-logo">AURELIS</Link>

      <section className="confirmation-card">
        <div className="confirmation-check">
          <Check size={28} />
        </div>

        <span>RESERVATION CONFIRMED</span>

        <h1>
          Your stay is
          <br />
          <em>reserved.</em>
        </h1>

        <p>
          Your reservation has been successfully created.
          We look forward to welcoming you.
        </p>

        <div className="confirmation-number">
          <span>RESERVATION ID</span>
          <strong>AUR-240926-{room.id}8</strong>
        </div>

        <div className="confirmation-details">
          <div>
            <CalendarDays size={17} />
            <span>
              24 — 26 Sep
              <small>2 nights</small>
            </span>
          </div>

          <div>
            <Users size={17} />
            <span>
              2 Guests
              <small>{room.name}</small>
            </span>
          </div>
        </div>

        <Link to="/" className="confirmation-home">
          <Home size={15} />
          Return home
        </Link>
      </section>
    </main>
  );
}