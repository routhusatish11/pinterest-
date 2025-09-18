// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import ImageCard from "../components/ImageCard";
import "../styles/home.css";

function Home() {
  const [pins, setPins] = useState([]);
  const [page, setPage] = useState(1);

  const fetchImages = async () => {
    const accessKey = "dyxTqBiEhMqVkJEaj_D3mPn1Gg90o2_0ORIIZIbpVsY";
    try {
      const res = await axios.get(`https://api.unsplash.com/photos/random`, {
        params: { count: 10 },
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      });
      setPins(prev => [...prev, ...res.data]);
    } catch (err) {
      console.error("Error fetching pins", err);
    }
  };

  const handleScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
      fetchImages();
    }
  };

  const refreshPins = () => {
    setPins([]);
    setPage(1);
    fetchImages();
  };

  useEffect(() => {
    fetchImages();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("refreshPins", refreshPins);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("refreshPins", refreshPins);
    };
  }, []);

  return (
    <div className="home-container">
      {pins.map((pin, index) => (
        <ImageCard key={index} pin={pin} />
      ))}
    </div>
  );
}

export default Home;
