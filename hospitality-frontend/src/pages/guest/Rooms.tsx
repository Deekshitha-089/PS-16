import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  CalendarDays,
  ChevronDown,
  SlidersHorizontal,
  Users,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../lib/api";
import type { Room } from "../../types/room";

interface BookingSearch {
  checkIn: string;
  checkOut: string;
  guests: number;
}

export default function Rooms() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const savedSearch = sessionStorage.getItem("bookingSearch");

  const bookingSearch: BookingSearch | null = savedSearch
    ? JSON.parse(savedSearch)
    : null;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Select date";

    const [year, month, day] = dateString.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const checkIn = formatDate(bookingSearch?.checkIn);
  const checkOut = formatDate(bookingSearch?.checkOut);
  const guests = bookingSearch?.guests ?? 2;

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);

        const response = await api.get<Room[]>("/api/rooms");

        setRooms(response.data);
      } catch (err) {
        console.error("Failed to load rooms:", err);
        setError("Unable to load rooms. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const getRoomStatus = (room: Room) => {
    if (room.availableRooms === 0) {
      return "reserved";
    }

    if (room.availableRooms <= 2) {
      return "limited";
    }

    return "available";
  };

  const getAvailabilityText = (room: Room) => {
    if (room.availableRooms === 0) {
      return "Currently unavailable";
    }

    if (room.availableRooms <= 2) {
      return `Only ${room.availableRooms} left`;
    }

    return `${room.availableRooms} rooms available`;
  };

  return (
    <main className="rooms-page">

      <header className="rooms-nav">
        <Link to="/" className="rooms-logo">
          AURELIS
        </Link>

        {isLoggedIn ? (
          <span className="rooms-account">Guest</span>
        ) : (
          <Link to="/login" className="rooms-account">
            Sign in
          </Link>
        )}
      </header>

      <section className="rooms-hero">

        <Link to="/" className="rooms-back">
          <ArrowLeft size={15} />
          Back
        </Link>

        <p>ROOM AVAILABILITY</p>

        <h1>
          Find your
          <br />
          <em>perfect stay.</em>
        </h1>

        <span>
          Select from rooms available for your chosen dates.
        </span>

      </section>

      <section className="availability-search">

        <div>
          <CalendarDays size={17} />

          <span>
            CHECK IN
            <strong>{checkIn}</strong>
          </span>
        </div>

        <div>
          <CalendarDays size={17} />

          <span>
            CHECK OUT
            <strong>{checkOut}</strong>
          </span>
        </div>

        <div>
          <Users size={17} />

          <span>
            GUESTS
            <strong>
              {guests} {guests === 1 ? "Guest" : "Guests"}
              <ChevronDown size={13} />
            </strong>
          </span>
        </div>

        <button onClick={() => navigate("/")}>
          Update search
          <ArrowRight size={16} />
        </button>

      </section>

      <section className="room-results">

        <div className="results-top">

          <div>
            <span>AVAILABLE ROOMS</span>

            <h2>
              {loading ? "Finding spaces..." : `${rooms.length} spaces found`}
            </h2>
          </div>

          <button className="filter-button">
            <SlidersHorizontal size={15} />
            Filters
          </button>

        </div>

        {error && (
          <p
            style={{
              padding: "30px 0",
              color: "#a04438",
            }}
          >
            {error}
          </p>
        )}

        <div className="room-results-grid">

          {rooms.map((room) => {
            const status = getRoomStatus(room);

            return (
              <article className="result-card" key={room.id}>

                <Link
                  to={`/rooms/${room.id}`}
                  className="result-image"
                >
                  <img
                    src={room.image}
                    alt={room.name}
                  />

                  <span
                    className={`inventory-status ${status}`}
                  >
                    {getAvailabilityText(room)}
                  </span>
                </Link>

                <div className="result-content">

                  <span className="result-type">
                    {room.type}
                  </span>

                  <h3>{room.name}</h3>

                  <p>{room.description}</p>

                  <div className="result-meta">

                    <span>
                      <Users size={14} />
                      {room.maxGuests} Guests
                    </span>

                    <span>
                      <BedDouble size={14} />
                      {room.beds}
                    </span>

                    <span>
                      {room.size} m²
                    </span>

                  </div>

                  <div className="result-bottom">

                    <div>
                      <strong>
                        ₹{Number(room.price).toLocaleString("en-IN")}
                      </strong>

                      <span>/ night</span>
                    </div>

                    {room.availableRooms > 0 ? (
                      <Link
                        to={`/rooms/${room.id}`}
                        className="view-room"
                      >
                        View room
                        <ArrowRight size={15} />
                      </Link>
                    ) : (
                      <button
                        className="unavailable-button"
                        disabled
                      >
                        Unavailable
                      </button>
                    )}

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </section>

    </main>
  );
}