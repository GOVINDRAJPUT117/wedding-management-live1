
import { useState } from "react";
import WebService from "../services/WebServices";
import WebAPI from "../services/WebAPI";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [store, setStore] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    gender: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStore((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await WebService.postAPICall(
        WebAPI.registerAPI,
        store
      );

      setMessage(
        res.data.message || "Registration successful. Please login."
      );

      setStore({
        name: "",
        email: "",
        password: "",
        mobile: "",
        gender: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card register-card">
        <div className="auth-icon">♥</div>

        <h1 className="auth-title">
          Create Account
        </h1>

        <p className="auth-subtitle">
          Join ShaadiVibes and plan your special celebration.
        </p>

        <form onSubmit={submitForm} autoComplete="off">
          <div className="auth-field">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              name="name"
              value={store.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              value={store.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create password"
              name="password"
              value={store.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
          </div>

          <div className="auth-field">
            <label>Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter 10-digit mobile number"
              name="mobile"
              value={store.mobile}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
            />
          </div>

          <div className="auth-field">
            <label>Gender</label>
            <select
              name="gender"
              value={store.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {message && (
          <p className="auth-message">{message}</p>
        )}

        <p className="auth-footer-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
