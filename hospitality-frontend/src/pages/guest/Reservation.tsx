import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Users,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import api from "../../lib/api";
import type { Room } from "../../types/room";

interface BookingSearch {
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface CreatedReservation {
  id: number;
  roomId: number;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  totalAmount: number;
  status: string;
}

export default function Reservation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const savedSearch = sessionStorage.getItem("bookingSearch");

  const bookingSearch: BookingSearch | null = savedSearch
    ? JSON.parse(savedSearch)
    : null;

  const checkIn = bookingSearch?.checkIn ?? "";
  const checkOut = bookingSearch?.checkOut ?? "";
  const guests = bookingSearch?.guests ?? 2;

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);

        const response = await api.get<Room>(
          `/api/rooms/${id}`
        );

        setRoom(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load room.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRoom();
    }
  }, [id]);

  const calculateNights = () => {
    if (!checkIn || !checkOut) {
      return 1;
    }

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);

    const difference =
      end.getTime() - start.getTime();

    const calculatedNights = Math.round(
      difference / (1000 * 60 * 60 * 24)
    );

    return calculatedNights > 0
      ? calculatedNights
      : 1;
  };

  const nights = calculateNights();

  const formatDate = (dateString: string) => {
    if (!dateString) {
      return "Not selected";
    }

    const [year, month, day] =
      dateString.split("-").map(Number);

    return new Date(
      year,
      month - 1,
      day
    ).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!room) return;

    if (!checkIn || !checkOut) {
      setError(
        "Please select your stay dates from the home page."
      );
      return;
    }

    if (guests > room.maxGuests) {
      setError(
        `This room allows a maximum of ${room.maxGuests} guests.`
      );
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const total =
        Number(room.price) * nights;

      const response =
        await api.post<CreatedReservation>(
          "/api/reservations",
          {
            roomId: room.id,

            guestName:
              `${firstName.trim()} ${lastName.trim()}`.trim(),

            guestEmail: email.trim(),

            checkIn,
            checkOut,
            guests,
            nights,
            totalAmount: total,
          }
        );

      sessionStorage.setItem(
        "latestReservation",
        JSON.stringify(response.data)
      );

      navigate(
        `/confirmation/${response.data.id}`
      );
    } catch (err) {
      console.error(
        "Reservation failed:",
        err
      );

      setError(
        "Unable to complete reservation. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="reserve-page">
        <div
          style={{
            padding: "100px",
            textAlign: "center",
          }}
        >
          Loading reservation...
        </div>
      </main>
    );
  }

  if (!room) {
    return (
      <main className="reserve-page">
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

  const total =
    Number(room.price) * nights;

  return (
    <main className="reserve-page">

      <header className="rooms-nav">

        <Link
          to="/"
          className="rooms-logo"
        >
          AURELIS
        </Link>

        <span className="secure-label">
          <Check size={14} />
          Secure reservation
        </span>

      </header>

      <div className="reserve-wrapper">

        <Link
          to={`/rooms/${room.id}`}
          className="compact-back"
        >
          <ArrowLeft size={15} />
          Room details
        </Link>

        <div className="reserve-grid">

          <section className="reserve-form">

            <span className="reserve-step">
              01 — GUEST DETAILS
            </span>

            <h1>Complete your stay.</h1>

            <p>
              Enter the guest information
              for this reservation.
            </p>

            {error && (
              <p
                style={{
                  color: "#a04438",
                  marginBottom: "18px",
                }}
              >
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div>
                  <label>First name</label>

                  <input
                    required
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) =>
                      setFirstName(
                        e.target.value
                      )
                    }
                  />
                </div>

                <div>
                  <label>Last name</label>

                  <input
                    required
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) =>
                      setLastName(
                        e.target.value
                      )
                    }
                  />
                </div>

              </div>

              <label>
                Email address
              </label>

              <input
                required
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

              <label>
                Phone number
              </label>

              <input
                required
                type="tel"
                placeholder="+91 98765 43210"
              />

              <label>
                Special requests
              </label>

              <textarea
                rows={3}
                placeholder="Arrival time, accessibility requests, preferences..."
              />

              <button
                className="confirm-reservation"
                type="submit"
                disabled={
                  submitting ||
                  room.availableRooms === 0
                }
              >
                {submitting
                  ? "Confirming..."
                  : "Confirm reservation"}

                {!submitting && (
                  <ArrowRight size={16} />
                )}
              </button>

            </form>

          </section>

          <aside className="booking-summary">

            <div className="summary-image">
              <img
                src={room.image}
                alt={room.name}
              />
            </div>

            <span>{room.type}</span>

            <h2>{room.name}</h2>

            <div className="summary-detail">

              <CalendarDays size={16} />

              <div>
                <span>STAY</span>

                <strong>
                  {formatDate(checkIn)}
                  {" — "}
                  {formatDate(checkOut)}
                </strong>
              </div>

            </div>

            <div className="summary-detail">

              <Users size={16} />

              <div>
                <span>GUESTS</span>

                <strong>
                  {guests}{" "}
                  {guests === 1
                    ? "Guest"
                    : "Guests"}
                </strong>
              </div>

            </div>

            <div className="summary-price">

              <span>
                ₹
                {Number(
                  room.price
                ).toLocaleString("en-IN")}
                {" × "}
                {nights}{" "}
                {nights === 1
                  ? "night"
                  : "nights"}
              </span>

              <strong>
                ₹
                {total.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

            <div className="summary-total">

              <span>Total</span>

              <strong>
                ₹
                {total.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

          </aside>

        </div>

      </div>

    </main>
  );
}