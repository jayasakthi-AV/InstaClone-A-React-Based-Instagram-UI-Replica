import React, { useEffect, useState } from "react";
import axios from "axios";

function Suggestion() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        width: "320px",
        backgroundColor: "#fafafa",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
        color: "#262626",
      }}
    >
      {/* Logged-in user */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center">
          <img
            src="https://i.postimg.cc/rpdCBzBY/jaicoder.jpg"
            alt="Your profile"
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              marginRight: "12px",
            }}
          />
          <div>
            <strong style={{ fontSize: "14px" }}>jayasakthi___</strong>
            <br />
            <span style={{ color: "gray", fontSize: "13px" }}>Jaiii</span>
          </div>
        </div>
        <span
          style={{
            color: "#0095f6",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "13px",
          }}
        >
          Switch
        </span>
      </div>

      {/* Suggested users title */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <strong style={{ color: "#8e8e8e", fontSize: "14px" }}>
          Suggested for you
        </strong>
        <span style={{ fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>
          See All
        </span>
      </div>

      {/* Suggested users list */}
      {users.map((user) => (
        <div
          key={user.id}
          className="d-flex align-items-center justify-content-between mb-3"
        >
          <div className="d-flex align-items-center">
            <img
              src={user.profilePic}
              alt={user.username}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                marginRight: "10px",
              }}
            />
            <div style={{ maxWidth: "160px" }}>
              <strong style={{ fontSize: "14px" }}>@{user.username}</strong>
              <br />
              <span
                style={{
                  color: "gray",
                  fontSize: "12px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "block",
                }}
              >
                Suggested for you
              </span>
            </div>
          </div>

          <button
            style={{
              backgroundColor: "#0095f6",
              border: "none",
              color: "white",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "12px",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            Follow
          </button>
        </div>
      ))}

      {/* Footer */}
      <div
        style={{
          fontSize: "11px",
          color: "#c7c7c7",
          marginTop: "40px",
          lineHeight: "18px",
        }}
      >
        <p>About • Help • Press • API • Jobs • Privacy • Terms • Locations</p>
        <p>Language • Meta Verified</p>
        <p>© 2025 INSTAGRAM FROM META</p>
      </div>
    </div>
  );
}

export default Suggestion;
