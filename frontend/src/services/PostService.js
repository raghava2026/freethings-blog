import API from './api';

class PostService {
  /**
   * Fetch all posts
   * @returns {Promise<Array>} List of posts
   */
  async getAllPosts() {
    try {
      const response = await API.get('/posts');
      return response.data;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  }

  /**
   * Create a new post
   * @param {Object} postData - Post data including title, description, etc.
   * @param {File} imageFile - Optional image file to upload with the post
   * @returns {Promise<Object>} Created post
   */
  async createPost(postData, imageFile = null) {
    try {
      // Create the post first
      const response = await API.post('/create', postData);

      // If there's an image, upload it and update the post with the image filename
      if (imageFile) {
        const filename = await this.uploadImage(imageFile);

        // Update the post with the image filename
        await API.put(`/update/${response.data._id}`, { picture: filename });
      }

      return response.data;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  }

  /**
   * Update an existing post
   * @param {string} postId - ID of the post to update
   * @param {Object} postData - Updated post data
   * @param {File} imageFile - Optional image file to upload with the post
   * @returns {Promise<Object>} Updated post
   */
  async updatePost(postId, postData, imageFile = null) {
    try {
      // Update the post first
      const response = await API.put(`/update/${postId}`, postData);

      // If there's an image, upload it and update the post with the image filename
      if (imageFile) {
        const filename = await this.uploadImage(imageFile);

        // Update the post with the image filename
        await API.put(`/update/${postId}`, { picture: filename });
      }

      return response.data;
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  }

  /**
   * Delete a post
   * @param {string} postId - ID of the post to delete
   * @returns {Promise<Object>} Deletion response
   */
  async deletePost(postId) {
    try {
      const response = await API.delete(`/delete/${postId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    }
  }

  /**
   * Get a single post by ID
   * @param {string} postId - ID of the post to retrieve
   * @returns {Promise<Object>} Post data
   */
  async getPostById(postId) {
    try {
      const response = await API.get(`/post/${postId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching post:', error);
      throw error;
    }
  }

  /**
   * Search posts by title or description
   * @param {string} searchTerm - Search term to look for
   * @returns {Promise<Array>} List of matching posts
   */
  async searchPosts(searchTerm) {
    try {
      const response = await API.get(`/posts?q=${encodeURIComponent(searchTerm)}`);
      return response.data;
    } catch (error) {
      console.error('Error searching posts:', error);
      throw error;
    }
  }



  /**
   * Export posts to Excel
   * @returns {Promise<Object>} Export response
   */
  async exportPostsToExcel() {
    try {
      const response = await API.get('/export/excel');
      return response.data;
    } catch (error) {
      console.error('Error exporting posts to Excel:', error);
      throw error;
    }
  }

  /**
   * Upload an image
   * @param {File} file - Image file to upload
   * @returns {Promise<Object>} Response from the server
   */
  async uploadImage(file) {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await API.post('/file/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  }

  /**
   * Get an image by filename
   * @param {string} filename - Name of the image file
   * @returns {Promise<Object>} Response from the server
   */
  async getImage(filename) {
    try {
      const response = await API.get(`/file/${filename}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching image:', error);
      throw error;
    }
  }
}

export default new PostService();