import { useState } from "react";
import PostService from "../services/PostService";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const createPost = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const postData = {
        title,
        description,
        username: localStorage.getItem('username') || 'user'
      };

      // Create the post with image if available
      await PostService.createPost(postData, image);

      alert("Post created successfully");
      navigate("/");
    } catch (error) {
      console.error("Error creating post:", error);
      alert("Failed to create post: " + (error.response?.data?.message || error.message || "Unknown error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container page-padding">
      <div className="glass" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
        <h2 className="title-xl" style={{ marginBottom: '2rem', textAlign: 'center' }}>Create New Post</h2>
        <form onSubmit={createPost} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label htmlFor="title" className="muted" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Title</label>
            <input
              id="title"
              type="text"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="muted" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Description</label>
            <textarea
              id="description"
              placeholder="Write your post content here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="6"
              required
              style={{ resize: 'vertical', minHeight: '120px' }}
            />
          </div>
          <div>
            <label className="muted" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ padding: '0.5rem' }}
            />
            {imagePreview && (
              <div style={{ marginTop: '1rem' }}>
                <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Image Preview:</p>
                <img
                  src={imagePreview}
                  alt="Preview"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '200px',
                    objectFit: "cover",
                    borderRadius: '8px',
                    border: '1px solid var(--border)'
                  }}
                />
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary"
              style={{ flex: 1 }}
            >
              {isLoading ? "Creating..." : "Create Post"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="btn btn-ghost"
              style={{ flex: 1 }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}