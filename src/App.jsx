import React from "react";
import Sidebar from "./Sidebar";
import Feed from "./Feed";
import Suggestion from "./Suggestion";

function App() {
  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#fafafa",
        height: "100vh",
        
        fontFamily: "Arial, sans-serif"
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          width: "250px",
          borderRight: "1px solid #ddd",
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          background: "#fff",
          zIndex: 10,
        }}
      >
        <Sidebar />
      </div>

      {/* Feed (center scrollable area) */}
      <div
        style={{
          flex: 1,
          marginLeft: "250px",
          marginRight: "350px",
          overflowY: "auto",
          height: "100vh",
          padding: "20px 0",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Feed />
      </div>

      {/* Suggestions (right side fixed) */}
      <div
        style={{
          width: "350px",
          borderLeft: "1px solid #ddd",
          position: "fixed",
          right: 0,
          top: 0,
          height: "100vh",
          backgroundColor: "#fafafa",
          padding: "20px",
        }}
      >
        <Suggestion />
      </div>
    </div>
  );
}

export default App;
