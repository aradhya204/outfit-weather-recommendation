import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    
    // Form state
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });
    
    // UI state
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear errors when user types
        if (error) setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!credentials.email || !credentials.password) {
            setError('Please enter both email and password.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // Calling the POST /login API endpoint
            const response = await api.post('/login', credentials);
            
            // Assuming response contains { token: "eyJ...", username: "..." }
            // or perhaps { accessToken: "..." }
            const token = response.data.token || response.data.accessToken;
            const username = response.data.username || response.data.email || credentials.email;
            
            if (token) {
                // Store the JWT token
                localStorage.setItem('token', token);
                // Storing username as well to sync with your App.jsx Navbar
                localStorage.setItem('username', username);
                
                // Redirect user to home page after successful login
                navigate('/');
                // Force a reload to trigger Navbar re-render if needed, 
                // but navigate('/') + React state usually works if set up right.
                // window.location.reload(); 
            } else {
                setError('Login failed: No token received from server.');
            }
        } catch (err) {
            console.error('Login error:', err);
            // Handle specific error statuses if we can, else generic message
            if (err.response) {
                if (err.response.status === 401 || err.response.status === 403) {
                    setError('Invalid email or password. Please try again.');
                } else if (err.response.data && err.response.data.message) {
                    setError(err.response.data.message);
                } else {
                    setError('Failed to login. Please check your credentials.');
                }
            } else {
                setError('Network error. Is the server running?');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h2>Welcome Back</h2>
                    <p>Enter your details to access your account.</p>
                </div>

                {error && (
                    <div className="login-error">
                        <span className="error-icon">⚠️</span>
                        {error}
                    </div>
                )}

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={credentials.email}
                            onChange={handleChange}
                            placeholder="hello@example.com"
                            disabled={isLoading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <div className="password-header">
                            <label htmlFor="password">Password</label>
                            <a href="#" className="forgot-password">Forgot password?</a>
                        </div>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={credentials.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            disabled={isLoading}
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className={`login-btn ${isLoading ? 'loading' : ''}`}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="login-footer">
                    <p>Don't have an account? <Link to="/register" className="register-link">Sign up</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
