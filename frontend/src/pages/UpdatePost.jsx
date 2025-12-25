import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PostService from "../services/PostService";

export default function UpdatePost() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Track original image filename in case we want to show it
  // But for now, we just show 'imagePreview' if a NEW file is selected
  // or we could show the existing image from server.
  const [currentPicture, setCurrentPicture] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const post = await PostService.getPostById(id);
        setTitle(post.title);
        setDescription(post.description);
        setCurrentPicture(post.picture);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching post:", error);
        alert("Failed to load post");
        navigate("/");
      }
    };

    fetchPost();
  }, [id, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const updatePost = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsUpdating(true);
    try {
      // 1. Update text fields
      await PostService.updatePost(id, {
        title,
        description,
        username: localStorage.getItem('username') || 'user'
      });

      // 2. If new image selected, upload it
      // Using the method signature: updatePost(id, data, imageFile)
      // If image is null, the service handles it (or we call it explicitly)

      // Actually, looking at PostService.js (Step 60), `updatePost` handles both.
      // calling it once with image should be enough if implemented correctly.
      // Let's call it with existing helper if needed.
      // Wait, the service call I see in the previous snippet (Step 57) called it TWICE.
      // "await PostService.updatePost(id, { ... });" then "await PostService.updatePost(id, { ... }, image);"
      // Let's just call it ONCE with the image if present.

      await PostService.updatePost(id, {
        title,
        description,
        username: localStorage.getItem('username') || 'user'
      }, image);

      alert("Post updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Error updating post:", error);
      alert("Failed to update post: " + (error.response?.data?.message || error.message || "Unknown error"));
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    // Use the glass container even for loading or simple text
    return (
      <div className="container page-padding" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="glass" style={{ padding: '2rem' }}>Loading post...</div>
      </div>
    );
  }

  return (
    <div className="container page-padding">
      <div className="glass" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
        <h2 className="title-xl" style={{ marginBottom: '2rem', textAlign: 'center' }}>Update Post</h2>
        <form onSubmit={updatePost} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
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
            <label className="muted" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Upload New Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ padding: '0.5rem' }}
            />

            {/* Show New Preview OR Current Image */}
            {imagePreview ? (
              <div style={{ marginTop: '1rem' }}>
                <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>New Image Preview:</p>
                <img
                  src={imagePreview}
                  alt="New Preview"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '200px',
                    objectFit: "cover",
                    borderRadius: '8px',
                    border: '1px solid var(--border)'
                  }}
                />
              </div>
            ) : currentPicture && (
              <div style={{ marginTop: '1rem' }}>
                <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Current Image:</p>
                <img
                  src={`http://localhost:8000/file/${currentPicture}`}
                  alt="Current"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '200px',
                    objectFit: "cover",
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    opacity: 0.8
                  }}
                />
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
              type="submit"
              disabled={isUpdating}
              className="btn btn-primary"
              style={{ flex: 1 }}
            >
              {isUpdating ? "Updating..." : "Update Post"}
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