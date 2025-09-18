import React, { useEffect, useState } from "react";
import "../styles/topbar.css";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

// React-icons
import { AiFillHome, AiOutlineReload, AiOutlineLogout } from "react-icons/ai";
import { IoMdAdd } from "react-icons/io";
import { FaRegBell, FaRegComment } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { BsSun, BsMoon } from "react-icons/bs";

function TopBar() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [darkMode, setDarkMode] = useState(false);

  // Load saved mode preference
  useEffect(() => {
    const darkPref = localStorage.getItem("darkMode") === "true";
    setDarkMode(darkPref);
    if (darkPref) document.documentElement.classList.add("dark-mode");
  }, []);

  const toggleDarkMode = () => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.remove("dark-mode");
      localStorage.setItem("darkMode", "false");
    } else {
      root.classList.add("dark-mode");
      localStorage.setItem("darkMode", "true");
    }
    setDarkMode(!darkMode);
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const handleRefresh = () => {
    const event = new Event("refreshPins");
    window.dispatchEvent(event);
  };

  return (
    <div className="topbar">
      <div className="app-title" onClick={() => navigate("/")}>
        <div className="app-name">Pinfinity</div>
        <div className="app-subcaption">Infinite pins, endless ideas.</div>
      </div>

      <div className="topbar-icons">
        <AiFillHome size={28} title="Home" onClick={() => navigate("/")} />
        <AiOutlineReload size={28} title="Refresh" onClick={handleRefresh} />
        <IoMdAdd size={28} title="Create" onClick={() => navigate("/create")} />
        <FaRegComment size={28} title="Chat" />
        <FaRegBell size={28} title="Notifications" />
        <CgProfile size={28} title="Profile" onClick={() => navigate("/profile")} />
        <span onClick={toggleDarkMode} title="Toggle Light/Dark Mode">
          {darkMode ? <BsSun size={28} /> : <BsMoon size={28} />}
        </span>
        <AiOutlineLogout
          size={28}
          title="Logout"
          className="logout-icon"
          onClick={handleLogout}
        />
      </div>
    </div>
  );
}

export default TopBar;
