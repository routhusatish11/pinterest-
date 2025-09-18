// src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import "../styles/profile.css";
import { useAuth } from "../context/AuthContext";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import ImageCard from "../components/ImageCard";

function Profile() {
  const { currentUser } = useAuth(); // updated
  const [uploadedPins, setUploadedPins] = useState([]);
  const [savedPins, setSavedPins] = useState([]);

  useEffect(() => {
    const fetchPins = async () => {
      if (!currentUser) return;
      const userDoc = await getDoc(doc(db, "users", currentUser.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUploadedPins(data.uploadedPins || []);
        setSavedPins(data.savedPins || []);
      }
    };
    fetchPins();
  }, [currentUser]);

  const handleUnsave = async (pinId) => {
    if (!currentUser) return;
    const newSaved = savedPins.filter((pin) => pin.id !== pinId);
    setSavedPins(newSaved);
    await updateDoc(doc(db, "users", currentUser.uid), { savedPins: newSaved });
  };

  const getInitial = () => {
    return currentUser?.displayName ? currentUser.displayName.charAt(0).toUpperCase() : "U";
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-pic">{getInitial()}</div>
        <h2 className="profile-name">{currentUser?.displayName}</h2>
      </div>

      <div className="profile-sections">
        <div className="pins-section">
          <h3>My Pins</h3>
          <div className="pins-grid">
            {uploadedPins.length ? (
              uploadedPins.map((pin, idx) => <ImageCard key={idx} pin={pin} />)
            ) : (
              <p>No uploaded pins yet.</p>
            )}
          </div>
        </div>

        <div className="saved-section">
          <h3>My Saves</h3>
          <div className="pins-grid">
            {savedPins.length ? (
              savedPins.map((pin, idx) => (
                <div key={idx} className="saved-pin-wrapper">
                  <ImageCard pin={pin} />
                  <button
                    className="unsave-btn"
                    onClick={() => handleUnsave(pin.id)}
                  >
                    Unsave
                  </button>
                </div>
              ))
            ) : (
              <p>No saved pins yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
