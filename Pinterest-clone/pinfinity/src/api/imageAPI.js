// src/api/imageAPI.js
const ACCESS_KEY = "dyxTqBiEhMqVkJEaj_D3mPn1Gg90o2_0ORIIZIbpVsY";

const fetchImages = async () => {
  const res = await fetch(
    `https://api.unsplash.com/photos/random?client_id=${ACCESS_KEY}&count=10`
  );
  const data = await res.json();
  return data.map((item) => ({
    url: item.urls.small,
    description: item.alt_description || "Beautiful image",
  }));
};

export default fetchImages;

