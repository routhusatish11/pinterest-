// src/pages/LandingPage.jsx
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/landing.css";

function LandingPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  // Redirect logged-in users to home
  useEffect(() => {
    if (currentUser) {
      navigate("/home");
    }
  }, [currentUser, navigate]);

  const handleJoin = () => {
    navigate("/signup");
  };

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-title"
        >
          Welcome to <span className="neon-text">Pinfinity</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="hero-subtitle"
        >
          Infinite Pins, Endless Ideas.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.1, boxShadow: "0 0 15px #ff0033" }}
          whileTap={{ scale: 0.95 }}
          className="join-btn"
          onClick={handleJoin}
        >
          Join Pinfinity
        </motion.button>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h2 className="neon-border">Endless Inspiration</h2>
          <p>
            Scroll through an infinite feed of creative ideas and
            breathtaking visuals curated for you.
          </p>
        </div>
        <div className="feature-card">
          <h2 className="neon-border">Create & Upload</h2>
          <p>
            Share your vision with the world. Upload your own creations and
            showcase your style.
          </p>
        </div>
        <div className="feature-card">
          <h2 className="neon-border">Save What You Love</h2>
          <p>
            Keep your favorite inspirations safe in one place. Your personal
            collection, forever.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2 className="neon-border">Why Pinfinity?</h2>
        <p>
          Pinfinity is more than just a gallery. It's a community of dreamers,
          creators, and explorers. Whether you want to find your next design
          idea or share your art with the world, Pinfinity gives you the
          platform to shine.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Pinfinity. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
