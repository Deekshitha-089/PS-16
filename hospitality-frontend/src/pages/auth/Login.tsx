import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import api from "../../lib/api";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const signupEmail = location.state?.email || "";

  const [email, setEmail] = useState(signupEmail);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/api/auth/login", {
        email: email.trim(),
        password,
      });

      const { token, role } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      /*
       * If the guest reached login while checking room
       * availability, bookingSearch will exist.
       *
       * Otherwise they simply go to the rooms page.
       */
      const bookingSearch = sessionStorage.getItem("bookingSearch");

      if (bookingSearch) {
        navigate("/rooms");
      } else if (role === "ADMIN") {
        // Admin dashboard will be connected later.
        navigate("/rooms");
      } else {
        navigate("/rooms");
      }
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError("Incorrect email or password.");
      } else {
        setError("Unable to sign in. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-visual login-visual">
        <Link to="/" className="auth-back">
          <ArrowLeft size={17} />
          Home
        </Link>

        <div className="auth-brand">AURELIS</div>

        <motion.div
          className="auth-quote"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span>WELCOME BACK</span>

          <h2>
            Your next stay
            <br />
            <em>starts here.</em>
          </h2>
        </motion.div>

        <div className="auth-visual-footer">
          Hospitality, intelligently managed.
        </div>
      </div>

      <div className="auth-form-side">
        <motion.div
          className="auth-form"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="auth-number">01 / LOGIN</span>

          <h1>Welcome back.</h1>

          <p className="auth-subtitle">
            Access your reservations and manage your stay.
          </p>

          <form onSubmit={handleLogin}>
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
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {showPassword ? (
                <EyeOff
                  size={17}
                  className="eye-icon"
                  onClick={() => setShowPassword(false)}
                  style={{ cursor: "pointer" }}
                />
              ) : (
                <Eye
                  size={17}
                  className="eye-icon"
                  onClick={() => setShowPassword(true)}
                  style={{ cursor: "pointer" }}
                />
              )}
            </div>

            <div className="auth-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <button type="button">
                Forgot password?
              </button>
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
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}

              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="auth-switch">
            New to Aurelis?
            <Link to="/signup"> Create an account</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}