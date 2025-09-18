import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { doc, updateDoc, arrayRemove, arrayUnion } from "firebase/firestore";
import { auth, db } from "../firebase";
import "../styles/pindetails.css";

// React icon for back
import { AiOutlineArrowLeft } from "react-icons/ai";

function PinDetails() {
  const location = useLocation();
  const { pin } = location.state || {};
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleSave = async () => {
    if (!user) return;
    try {
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { savedPins: arrayUnion(pin) });
      alert("Saved to My Saves!");
    } catch (err) {
      console.error("Failed to save pin:", err);
      alert("Failed to save pin.");
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pin.urls.full || pin.urls.regular;
    link.download = `pin-${pin.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    } catch {
      alert("Copy failed. You can manually copy the URL.");
    }
  };

  if (!pin) return <p>Loading...</p>;

  return (
    <div className="pin-details-container">
      <div className="pin-details-back" onClick={() => navigate("/")}>
        <AiOutlineArrowLeft size={28} title="Back to Feed" />
      </div>

      <img
        src={pin.urls.regular}
        alt={pin.alt_description}
        className="pin-details-img"
      />

      <div className="pin-details-actions">
        <p>{pin.description || "No description provided."}</p>
        <button onClick={handleSave}>Save</button>
        <button onClick={handleDownload}>Download</button>
        <button onClick={handleShare}>Share</button>
      </div>
    </div>
  );
}

export default PinDetails;
