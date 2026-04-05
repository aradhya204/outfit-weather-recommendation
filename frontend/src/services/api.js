import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding the JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Ensure there are no double Bearer prefixes
      if (token.startsWith('Bearer ')) {
          config.headers.Authorization = token;
      } else {
          config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    console.error('Request setup error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for generic error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with an error status code outside 2xx
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          console.error('Bad Request:', data?.message || 'Invalid request parameters');
          break;
        case 401:
          console.error('Unauthorized: Invalid or expired token.');
          // Optional: Automatically clean up token and redirect to login
          // localStorage.removeItem('token');
          // window.location.href = '/login';
          break;
        case 403:
          console.error('Forbidden: You do not have permission to access this resource.');
          break;
        case 404:
          console.error('Not Found: The requested endpoint does not exist.', data?.message);
          break;
        case 500:
          console.error('Internal Server Error:', data?.message || 'Houston, we have a problem.');
          break;
        default:
          console.error(`API Error - Status: ${status}`, data);
      }
    } else if (error.request) {
      // Request was made but no response was received
      console.error('Network Error: No response received from server. Is the backend running?', error.request);
    } else {
      // Something went wrong setting up the request
      console.error('Request Configuration Error:', error.message);
    }
    
    // Always reject the promise so the calling component can still handle errors locally
    return Promise.reject(error);
  }
);

export default api;
