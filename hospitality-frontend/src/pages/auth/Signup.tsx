import {
  ArrowLeft,
  ArrowRight,
  Check,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import api from "../../lib/api";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/api/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      navigate("/login", {
        state: {
          email: email.trim(),
          registered: true,
        },
      });
    } catch (err: any) {
      if (err.response?.data) {
        setError(
          typeof err.response.data === "string"
            ? err.response.data
            : "Unable to create account."
        );
      } else {
        setError("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="signup-page">
      <Link to="/" className="signup-home">
        <ArrowLeft size={16} />
        Back home
      </Link>

      <div className="signup-top">
        <Link to="/" className="signup-logo">
          AURELIS
        </Link>

        <div className="signup-login">
          Already a member?
          <Link to="/login"> Sign in</Link>
        </div>
      </div>

      <section className="signup-content">
        <motion.div
          className="signup-intro"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>CREATE YOUR ACCOUNT</span>

          <h1>
            Your stay,
            <br />
            <em>your way.</em>
          </h1>

          <p>
            Create one account to discover rooms, make reservations
            and manage every stay from one place.
          </p>

          <div className="signup-benefits">
            <div>
              <Check size={15} />
              Faster reservations
            </div>

            <div>
              <Check size={15} />
              Manage upcoming stays
            </div>

            <div>
              <Check size={15} />
              Real-time room availability
            </div>
          </div>
        </motion.div>

        <motion.div
          className="signup-card"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="signup-step">
            <span>01</span>
            <div />
            <span className="inactive">02</span>
          </div>

          <p className="signup-step-label">
            STEP 01 — ACCOUNT DETAILS
          </p>

          <h2>Let's get to know you.</h2>

          <form onSubmit={handleSignup}>
            <label>Full name</label>

            <div className="auth-input">
              <User size={17} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <label>Email address</label>

            <div className="auth-input">
              <Mail size={17} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label>Password</label>

            <div className="auth-input">
              <LockKeyhole size={17} />
              <input
                type="password"
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p
                style={{
                  marginTop: "12px",
                  fontSize: "13px",
                  color: "#a04438",
                }}
              >
                {error}
              </p>
            )}

            <button
              className="signup-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}

              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="signup-terms">
            By creating an account, you agree to our Terms of Service
            and Privacy Policy.
          </p>
        </motion.div>
      </section>
    </main>
  );
}