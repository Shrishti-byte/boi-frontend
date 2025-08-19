import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../screens/common.css";

function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2500); // 2.5 sec splash

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash">
      <div className="splash-content">
        {/* 🔹 Main App Name */}
        <h1 className="splash-text">Bank of India</h1>

        {/* 🔹 Tagline */}
        <p className="splash-tagline">Relationship Beyond Banking</p>

        {/* 🔹 Loading Spinner */}
        <div className="loader"></div>
      </div>
    </div>
  );
}

export default SplashScreen;