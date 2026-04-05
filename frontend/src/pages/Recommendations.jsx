import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './Recommendations.css';

const Recommendations = () => {
    const [selectedWeather, setSelectedWeather] = useState('Hot');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Weather options mapped to visual emojis and labels
    const weatherOptions = [
        { label: 'Hot', icon: '☀️' },
        { label: 'Cold', icon: '❄️' },
        { label: 'Rain', icon: '🌧️' }
    ];

    // Fetch recommended products based on the selected weather condition
    const fetchRecommendations = async (weatherCondition) => {
        setSelectedWeather(weatherCondition);
        setLoading(true);
        setError(null);

        try {
            // Reusing our pre-configured Axios instance for auth/base URL handling
            const response = await api.get(`/products/recommend?weather=${weatherCondition}`);
            setProducts(response.data || []);
        } catch (err) {
            console.error('Error fetching recommendations:', err);
            setError(err.response?.data?.message || `Failed to find outfits for ${weatherCondition} weather.`);
        } finally {
            setLoading(false);
        }
    };

    // Load initial recommendations on mount
    useEffect(() => {
        fetchRecommendations('Hot');
    }, []);

    return (
        <div className="recommendations-container">
            <header className="recommendations-header">
                <h1>What's the weather like?</h1>
                <p>Select the condition outside, and we'll suggest the perfect outfit.</p>
                
                <div className="weather-toggle-group">
                    {weatherOptions.map((option) => (
                        <button
                            key={option.label}
                            onClick={() => fetchRecommendations(option.label)}
                            className={`weather-btn ${selectedWeather === option.label ? 'active' : ''}`}
                            disabled={loading}
                        >
                            <span className="weather-icon">{option.icon}</span>
                            {option.label}
                        </button>
                    ))}
                </div>
            </header>

            <div className="recommendations-content">
                {loading ? (
                    <div className="loading-state">
                        <div className="custom-spinner"></div>
                        <p>Curating the perfect {selectedWeather.toLowerCase()} weather looks...</p>
                    </div>
                ) : error ? (
                    <div className="error-state">
                        <span className="error-icon">⚠️</span>
                        <h3>Oops, ran into an issue</h3>
                        <p>{error}</p>
                        <button onClick={() => fetchRecommendations(selectedWeather)} className="retry-btn">
                            Try Again
                        </button>
                    </div>
                ) : products.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-icon">🧥</span>
                        <h3>No recommendations found</h3>
                        <p>We couldn't find any outfits matching "{selectedWeather}" weather right now.</p>
                    </div>
                ) : (
                    <div className="outfit-grid">
                        {products.map((product) => (
                            <div key={product.id || product._id} className="outfit-card">
                                <div className="outfit-image-container">
                                    {product.imageUrl ? (
                                        <img src={product.imageUrl} alt={product.name} />
                                    ) : (
                                        <div className="outfit-placeholder">
                                            {product.category || 'Clothing'}
                                        </div>
                                    )}
                                    <div className="outfit-badge">{selectedWeather} Pick</div>
                                </div>
                                <div className="outfit-details">
                                    <span className="outfit-category">{product.category}</span>
                                    <h3 className="outfit-name">{product.name}</h3>
                                    <div className="outfit-footer">
                                        <span className="outfit-price">
                                            ${parseFloat(product.price || 0).toFixed(2)}
                                        </span>
                                        <button className="add-cart-btn">View Item</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Recommendations;
