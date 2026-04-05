import React, { useState } from 'react';
import api from '../services/api';
import './WeatherDashboard.css';

const WeatherDashboard = () => {
    const [city, setCity] = useState('');
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!city.trim()) return;

        setLoading(true);
        setError(null);
        setRecommendation(null);
        try {
            const response = await api.get(`/products/recommend?city=${city}`);
            setRecommendation(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Recommendation error:", err);
            setError(err.response?.data?.message || "Could not fetch recommendations. Please check the city name.");
            setLoading(false);
        }
    };

    return (
        <div className="weather-dashboard">
            <div className="search-section">
                <h2>Intelligent Outfit Recommendations</h2>
                <p>Personalized full-outfit sets based on your local climate.</p>
                <form onSubmit={handleSearch} className="search-form">
                    <input 
                        type="text" 
                        value={city} 
                        onChange={(e) => setCity(e.target.value)} 
                        placeholder="Search your city..."
                        className="city-input"
                    />
                    <button type="submit" className="search-btn" disabled={loading}>
                        {loading ? <div className="spinner-small"></div> : 'Get Smart Outfit'}
                    </button>
                </form>
            </div>

            {error && <div className="error-msg">⚠️ {error}</div>}

            {recommendation && (
                <div className="recommendation-container">
                    <div className="weather-summary-bar">
                        <div className="weather-main-info">
                            <span className="weather-city">{recommendation.weather.city}</span>
                            <span className="weather-temp">{Math.round(recommendation.weather.temp)}°C</span>
                            <span className="weather-condition">{recommendation.weather.condition}</span>
                        </div>
                        <div className="ai-reason">
                            <span className="ai-badge">AI SUGGESTION</span>
                            <p>{recommendation.reason}</p>
                        </div>
                    </div>

                    <div className="outfit-combination-section">
                        <h3>Complete Your Look</h3>
                        <div className="outfit-set-grid">
                            {['top', 'bottom', 'footwear'].map(type => (
                                <div key={type} className="outfit-card-enhanced">
                                    <div className="outfit-type-label">{type.toUpperCase()}</div>
                                    <div className="outfit-card-img">
                                        <img src={recommendation.fullSet[type].imageUrl} alt={recommendation.fullSet[type].name} />
                                    </div>
                                    <div className="outfit-card-body">
                                        <h4>{recommendation.fullSet[type].name}</h4>
                                        <p>${recommendation.fullSet[type].price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="more-options-section">
                        <h4>More {recommendation.category} Options</h4>
                        <div className="options-scroll">
                            {recommendation.allOptions.map(option => (
                                <div key={option.id} className="small-option-card">
                                    <img src={option.imageUrl} alt={option.name} />
                                    <span>{option.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WeatherDashboard;
