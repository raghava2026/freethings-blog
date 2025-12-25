import API from './api';

class UserService {
  /**
   * Login user
   * @param {string} username - Username
   * @param {string} password - Password
   * @returns {Promise<Object>} Login response with token
   */
  async login(username, password) {
    try {
      const response = await API.post('/login', { username, password });
      return response.data;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  }

  /**
   * Signup user
   * @param {string} name - User's name
   * @param {string} username - Desired username
   * @param {string} password - Password
   * @returns {Promise<Object>} Signup response
   */
  async signup(name, username, password) {
    try {
      const response = await API.post('/signup', { name, username, password });
      return response.data;
    } catch (error) {
      console.error('Error signing up:', error);
      throw error;
    }
  }

  /**
   * Logout user
   * @returns {Promise<Object>} Logout response
   */
  async logout() {
    try {
      const response = await API.post('/logout');
      return response.data;
    } catch (error) {
      console.error('Error logging out:', error);
      throw error;
    }
  }
}

export default new UserService();