import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Coffee,
  Maximize2,
  Users,
  Wifi,
  Wind,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import api from "../../lib/api";
import type { Room } from "../../types/room";

interface BookingSearch {
  checkIn: string;
  checkOut: string;
  guests: number;
}

export default function RoomDetails() {
  const { id } = useParams();

  const [room, setRoom] = useState<Room | null>(null);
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

  const calculateNights = () => {
    if (!bookingSearch?.checkIn || !bookingSearch?.checkOut) {
      return 1;
    }

    const checkIn = new Date(`${bookingSearch.checkIn}T00:00:00`);
    const checkOut = new Date(`${bookingSearch.checkOut}T00:00:00`);

    const difference = checkOut.getTime() - checkIn.getTime();

    const nights = Math.round(
      difference / (1000 * 60 * 60 * 24)
    );

    return nights > 0 ? nights : 1;
  };

  const nights = calculateNights();

  const checkIn = formatDate(bookingSearch?.checkIn);
  const checkOut = formatDate(bookingSearch?.checkOut);
  const guests = bookingSearch?.guests ?? 2;

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);

        const response = await api.get<Room>(`/api/rooms/${id}`);

        setRoom(response.data);
      } catch (err) {
        console.error("Failed to load room:", err);
        setError("Room not found.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRoom();
    }
  }, [id]);

  if (loading) {
    return (
      <main className="compact-room-page">
        <div
          style={{
            padding: "100px",
            textAlign: "center",
          }}
        >
          Loading room...
        </div>
      </main>
    );
  }

  if (error || !room) {
    return (
      <main className="compact-room-page">
        <div
          style={{
            padding: "100px",
            textAlign: "center",
          }}
        >
          {error || "Room not found."}
        </div>
      </main>
    );
  }

  const total = Number(room.price) * nights;

  return (
    <main className="compact-room-page">

      <header className="rooms-nav">

        <Link to="/" className="rooms-logo">
          AURELIS
        </Link>

        {isLoggedIn ? (
          <span className="rooms-account">
            Guest
          </span>
        ) : (
          <Link to="/login" className="rooms-account">
            Sign in
          </Link>
        )}

      </header>

      <div className="compact-room-wrapper">

        <Link to="/rooms" className="compact-back">
          <ArrowLeft size={15} />
          Available rooms
        </Link>

        <div className="compact-room-grid">

          <div className="compact-room-image">

            <img
              src={room.image}
              alt={room.name}
            />

            <span className="compact-availability">
              <Check size={13} />

              {room.availableRooms > 0
                ? `${room.availableRooms} rooms available`
                : "Currently unavailable"}
            </span>

          </div>

          <section className="compact-room-info">

            <span className="compact-type">
              {room.type}
            </span>

            <h1>{room.name}</h1>

            <div className="compact-meta">

              <span>
                <Users size={15} />
                {room.maxGuests} Guests
              </span>

              <span>
                <BedDouble size={15} />
                {room.beds}
              </span>

              <span>
                <Maximize2 size={15} />
                {room.size} m²
              </span>

            </div>

            <p className="compact-description">
              {room.description} A thoughtfully designed space combining
              natural materials, modern comfort and effortless hospitality.
            </p>

            <div className="compact-amenities">

              <span>
                <Wifi size={15} />
                Wi-Fi
              </span>

              <span>
                <Wind size={15} />
                Climate control
              </span>

              <span>
                <Coffee size={15} />
                Coffee & minibar
              </span>

            </div>

            <div className="compact-booking">

              <div className="compact-dates">

                <div>
                  <span>CHECK IN</span>
                  <strong>{checkIn}</strong>
                </div>

                <div>
                  <span>CHECK OUT</span>
                  <strong>{checkOut}</strong>
                </div>

                <div>
                  <span>GUESTS</span>
                  <strong>
                    {guests} {guests === 1 ? "Guest" : "Guests"}
                  </strong>
                </div>

              </div>

              <div className="compact-total">

                <div>
                  <span>
                    ₹{Number(room.price).toLocaleString("en-IN")} / night
                  </span>

                  <strong>
                    ₹{total.toLocaleString("en-IN")}
                  </strong>

                  <small>
                    Total · {nights} {nights === 1 ? "night" : "nights"}
                  </small>
                </div>

                {room.availableRooms > 0 ? (
                  <Link
                    to={`/reserve/${room.id}`}
                    className="compact-reserve"
                  >
                    Reserve
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <button
                    className="compact-reserve"
                    disabled
                  >
                    Unavailable
                  </button>
                )}

              </div>

            </div>

          </section>

        </div>

      </div>

    </main>
  );
}