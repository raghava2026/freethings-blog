import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PostService from "../services/PostService";
import ExportUtil from "../utils/ExportUtil";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredPosts, setFilteredPosts] = useState([]);
  const navigate = useNavigate();

  // Get current user only once or when needed (checking localStorage)
  const currentUser = localStorage.getItem('username');

  const getPosts = async () => {
    try {
      const res = await PostService.getAllPosts();
      // User wants to see ALL posts, not just their own.
      setPosts(res);
      setFilteredPosts(res);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  const deletePost = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await PostService.deletePost(id);
        getPosts();
      } catch (error) {
        console.error("Error deleting post:", error);
        alert("Failed to delete post");
      }
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.trim() === "") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter(post =>
        post.title.toLowerCase().includes(term.toLowerCase()) ||
        post.description.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredPosts(filtered);
    }
  };

  const handleEdit = (postId) => {
    navigate(`/edit/${postId}`);
  };

  const handleExport = (format) => {
    if (posts.length === 0) {
      alert("No posts to export");
      return;
    }

    switch (format) {
      case "excel":
        ExportUtil.exportToExcel(posts);
        break;
      default:
        console.error("Unknown export format:", format);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="stack-xl">
          <div>
            <h1 className="title-xl">Stories & Ideas</h1>
            <p className="muted">
              A sleek, distraction-free canvas to read, write, and share what
              matters.
            </p>
          </div>

          <div className="search-shell">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
        </div>
      </section>

      <section className="stack-lg">
        <div className="section-head">
          <h2 className="title-xl" style={{ fontSize: "1.6rem" }}>
            All Posts
          </h2>
          <button onClick={() => handleExport("excel")} className="btn btn-ghost">
            📊 Export
          </button>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="empty-state">
            <strong>No posts found.</strong> Start writing to see your work here.
          </div>
        ) : (
          <div className="grid-cards">
            {filteredPosts.map((p) => (
              <div key={p._id} className="card post-card">
                <div className="card-content stack">
                  {p.picture && (
                    <img
                      src={`http://localhost:8000/file/${p.picture}`}
                      alt={p.title}
                      className="post-image"
                      style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }}
                    />
                  )}

                  <div className="chips">
                    <span className="tag">Article</span>
                    <span className="tag">{p.title?.length || 0} chars</span>
                    <span className="tag" style={{ marginLeft: 'auto', backgroundColor: 'rgba(255,255,255,0.02)' }}>@{p.username}</span>
                  </div>

                  <h3 className="post-title" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{p.title}</h3>
                  <p className="post-desc" style={{ color: 'var(--muted)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.description}</p>

                  <div className="card-actions" style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                    {/* Only show Edit/Delete if current user owns the post */}
                    {currentUser === p.username ? (
                      <>
                        <button
                          onClick={() => handleEdit(p._id)}
                          className="btn btn-primary"
                          style={{ flex: 1 }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deletePost(p._id)}
                          className="btn btn-ghost"
                          style={{ flex: 1, borderColor: "rgba(255,255,255,0.1)" }}
                        >
                          Delete
                        </button>
                      </>
                    ) : (
                      <span className="muted" style={{ fontSize: '0.9rem', width: '100%', textAlign: 'center', padding: '0.5rem' }}>
                        By {p.username}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}