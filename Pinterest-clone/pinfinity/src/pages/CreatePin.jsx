import React, { useState } from "react";
import { auth, db, storage } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "../styles/createpin.css";

function CreatePin() {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!image || !description.trim()) {
      alert("Please select an image and add a description.");
      return;
    }

    setUploading(true);
    const imageRef = ref(storage, `pins/${user.uid}/${Date.now()}_${image.name}`);

    try {
      // Upload image to Firebase Storage
      await uploadBytes(imageRef, image);
      const downloadURL = await getDownloadURL(imageRef);

      const newPin = {
        id: Date.now().toString(),
        imageUrl: downloadURL,
        description,
        timestamp: Date.now(),
      };

      // Save new pin to Firestore under user's uploadedPins
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, {
        uploadedPins: arrayUnion(newPin),
      });

      alert("Pin uploaded successfully!");
      // Navigate to Profile page to see the new pin
      navigate("/profile");

    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload pin.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="create-pin-container">
      <h2>📤 Upload a New Pin</h2>

      <div className="upload-box">
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {image && <img src={URL.createObjectURL(image)} alt="Preview" className="preview-img" />}
      </div>

      <textarea
        placeholder="Add a description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? "Uploading..." : "Upload Pin"}
      </button>
    </div>
  );
}

export default CreatePin;
