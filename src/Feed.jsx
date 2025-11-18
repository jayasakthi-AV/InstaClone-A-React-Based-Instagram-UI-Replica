import React from "react";
import Stories from "./Stories";
import Posts from "./Post";

export default function Feed() {
  return (
    <div
      className="feed-column"
      style={{
        width: "100%",
        maxWidth: "470px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/*  Stories Section (Fixed height + flex center) */}
      <div className="stories-bar">
        <Stories />
      </div>

      {/*  Posts Section */}
      <Posts />
    </div>
  );
}
