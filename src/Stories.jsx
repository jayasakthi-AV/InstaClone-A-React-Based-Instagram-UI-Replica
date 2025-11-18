import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaTimes } from "react-icons/fa";

export default function Stories() {
  const [users, setUsers] = useState([]);
  const [myStory, setMyStory] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3002/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleAddStory = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setMyStory(imageUrl);
    }
  };

  const handleDeleteStory = () => {
    setMyStory(null);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "15px",
        overflowX: "auto",
        overflowY: "hidden",
        padding: "10px 15px",
        height: "130px",
        scrollBehavior: "smooth",
      }}
    >
      {/* ✅ Your story */}
      <div style={{ textAlign: "center", minWidth: "80px" }}>
        <div
          style={{
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            border: "2px solid #d6249f",
            padding: "3px",
            position: "relative",
            margin: "auto",
            cursor: "pointer",
            overflow: "hidden",
          }}
        >
          <label htmlFor="storyUpload" style={{ cursor: "pointer" }}>
            <img
              src={
                myStory ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="Your Story"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          </label>

          {/* Add icon */}
          {!myStory && (
            <div
              style={{
                position: "absolute",
                bottom: "0",
                right: "0",
                backgroundColor: "#0095f6",
                color: "white",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              <FaPlus />
            </div>
          )}

          {/* Delete icon */}
          {myStory && (
            <button
              onClick={handleDeleteStory}
              style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "18px",
                height: "18px",
                fontSize: "10px",
                cursor: "pointer",
              }}
            >
              <FaTimes />
            </button>
          )}
        </div>

        <input
          id="storyUpload"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleAddStory}
        />
        <div style={{ fontSize: "12px", marginTop: "5px" }}>Your Story</div>
      </div>

      {/*  Other users’ stories */}
      {users.map((user) => (
        <div key={user.id} style={{ textAlign: "center", minWidth: "80px" }}>
          <div
            style={{
              width: "65px",
              height: "65px",
              borderRadius: "50%",
              border: "2px solid #d6249f",
              padding: "3px",
              margin: "auto",
              overflow: "hidden",
            }}
          >
            <img
              src={user.profilePic}
              alt={user.username}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          </div>
          <div style={{ fontSize: "12px", marginTop: "5px" }}>
            @{user.username}
          </div>
        </div>
      ))}
    </div>
  );
}
