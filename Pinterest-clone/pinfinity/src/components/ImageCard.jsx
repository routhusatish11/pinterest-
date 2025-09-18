import React from "react";
import "../styles/imagecard.css";
import { useNavigate } from "react-router-dom";

function ImageCard({ pin }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/pin/${pin.id}`, { state: { pin } });
  };

  return (
    <div className="image-card" onClick={handleClick}>
      <img src={pin.urls?.regular || pin.imageUrl} alt={pin.alt_description || "Pin"} />
    </div>
  );
}

export default ImageCard;
