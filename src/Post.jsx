import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart, FaRegHeart, FaRegComment, FaShare } from "react-icons/fa";
import "./Post.css";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [likedPosts, setLikedPosts] = useState({});

  
  useEffect(() => {
    axios.get("http://localhost:3002/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));

    axios.get("http://localhost:3002/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  
  const getUser = (userId) => {
    return users.find(user => user.id == userId);
  };

  
  const handleLike = (postId) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId],
    }));

    setPosts(prevPosts =>
      prevPosts.map(p =>
        p.id === postId
          ? { ...p, likes: likedPosts[postId] ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  
  const handleAddComment = (postId) => {
    if (!commentText[postId]?.trim()) return;

    const newComment = {
      user: "jaii_coder",
      text: commentText[postId],
    };

    setPosts(prevPosts =>
      prevPosts.map(p =>
        p.id === postId
          ? { ...p, comments: [...p.comments, newComment] }
          : p
      )
    );

    setCommentText(prev => ({ ...prev, [postId]: "" }));
  };

  return (
    <div className="posts" style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "10px"
    }}>
      {posts.map((post) => {
        const user = getUser(post.userId);
        return (
          <div key={post.id} className="card m-3" style={{
            width: "100%",
            maxWidth: "400px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            background: "#fff",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            overflow: "hidden"
          }}>
            {/* User info */}
            <div className="d-flex align-items-center p-2" style={{ borderBottom: "1px solid #eee" }}>
              <img
                src={user?.profilePic}
                alt="profile"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  marginRight: "10px",
                  objectFit: "cover"
                }}
              />
              <strong>@{user?.username}</strong>
            </div>

            {/* Post image */}
            <img
              src={post.image}
              alt="post"
              style={{
                width: "100%",
                height: "400px",
                objectFit: "cover",
              }}
            />

            {/* Post actions */}
            <div className="d-flex justify-content-between align-items-center p-2" style={{ fontSize: "20px" }}>
              <div>
                {likedPosts[post.id] ? (
                  <FaHeart
                    color="red"
                    style={{ marginRight: "15px", cursor: "pointer" }}
                    onClick={() => handleLike(post.id)}
                  />
                ) : (
                  <FaRegHeart
                    style={{ marginRight: "15px", cursor: "pointer" }}
                    onClick={() => handleLike(post.id)}
                  />
                )}
                <FaRegComment style={{ marginRight: "15px", cursor: "pointer" }} />
                <FaShare style={{ cursor: "pointer" }} />
              </div>
            </div>

            {/* Caption, likes, and comments */}
            <div className="p-2">
              <strong>{post.likes} likes</strong>
              <p><strong>@{user?.username}</strong> {post.caption}</p>

              {/* Comments */}
              {post.comments.map((c, index) => (
                <p key={index} style={{ margin: "0" }}>
                  <strong>@{c.user}</strong> {c.text}
                </p>
              ))}

              {/* Add new comment */}
              <div style={{ display: "flex", marginTop: "8px" }}>
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText[post.id] || ""}
                  onChange={(e) =>
                    setCommentText({ ...commentText, [post.id]: e.target.value })
                  }
                  style={{
                    flex: 1,
                    border: "none",
                    borderBottom: "1px solid #ccc",
                    outline: "none",
                    padding: "5px",
                  }}
                />
                <button
                  onClick={() => handleAddComment(post.id)}
                  style={{
                    border: "none",
                    background: "none",
                    color: "#0095f6",
                    fontWeight: "bold",
                    cursor: "pointer",
                    marginLeft: "5px",
                  }}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Posts;
