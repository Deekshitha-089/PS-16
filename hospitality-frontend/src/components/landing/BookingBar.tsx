import { CalendarDays, ChevronDown, Search, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function BookingBar() {
  const navigate = useNavigate();

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const formatForInput = (date: Date) =>
    date.toISOString().split("T")[0];

  const [checkIn, setCheckIn] = useState(formatForInput(today));
  const [checkOut, setCheckOut] = useState(formatForInput(tomorrow));
  const [guests, setGuests] = useState(2);

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out must be after check-in.");
      return;
    }

    const bookingSearch = {
      checkIn,
      checkOut,
      guests,
    };

    sessionStorage.setItem(
      "bookingSearch",
      JSON.stringify(bookingSearch)
    );

    const token = localStorage.getItem("token");

    if (token) {
      navigate("/rooms");
    } else {
      navigate("/login");
    }
  };

  return (
    <motion.div
      className="booking-wrapper"
      initial={{ opacity: 0, y: 70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 1 }}
    >
      <div className="booking-bar">

        <div className="booking-field">
          <CalendarDays size={18} />

          <div>
            <span>CHECK IN</span>

            <input
              type="date"
              value={checkIn}
              min={formatForInput(today)}
              onChange={(e) => {
                const newCheckIn = e.target.value;

                setCheckIn(newCheckIn);

                if (
                  new Date(checkOut) <= new Date(newCheckIn)
                ) {
                  const nextDay = new Date(newCheckIn);
                  nextDay.setDate(nextDay.getDate() + 1);

                  setCheckOut(formatForInput(nextDay));
                }
              }}
            />
          </div>
        </div>

        <div className="booking-divider" />

        <div className="booking-field">
          <CalendarDays size={18} />

          <div>
            <span>CHECK OUT</span>

            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
        </div>

        <div className="booking-divider" />

        <div className="booking-field">
          <Users size={18} />

          <div>
            <span>GUESTS</span>

            <strong>
              <select
                value={guests}
                onChange={(e) =>
                  setGuests(Number(e.target.value))
                }
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
                <option value={5}>5 Guests</option>
                <option value={6}>6 Guests</option>
              </select>

              <ChevronDown size={14} />
            </strong>
          </div>
        </div>

        <button
          className="search-button"
          onClick={handleSearch}
        >
          <Search size={19} />
          Check availability
        </button>

      </div>
    </motion.div>
  );
}