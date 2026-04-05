import React, { useState, useEffect } from 'react';
import api from '../services/api';
import WeatherDashboard from '../components/WeatherDashboard';
import './Home.css';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Using the api.js service, base URL is already http://localhost:8080.
                // Depending on your backend API structure, you might need to adjust this endpoint.
                const response = await api.get('/products');
                
                // Assuming response.data contains the array of products
                setProducts(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError(err.response?.data?.message || err.message || 'Failed to load products. Please try again later.');
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="home-container loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Loading the latest outfits...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="home-container error-container">
                <div className="error-icon">⚠️</div>
                <h2>Oops! Something went wrong.</h2>
                <p>{error}</p>
                <button onClick={() => window.location.reload()} className="retry-btn">
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="home-container">
            <header className="home-header">
                <h1>Discover Your Style</h1>
                <p>Find the perfect outfit for any weather condition.</p>
            </header>

            <WeatherDashboard />

            {products.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">👕</div>
                    <p>No products available at the moment.</p>
                </div>
            ) : (
                <div className="product-grid">
                    {products.map((product) => (
                        <div key={product.id || product._id} className="product-card">
                            <div className="product-image-container">
                                {product.imageUrl ? (
                                    <img src={product.imageUrl} alt={product.name} className="product-image" />
                                ) : (
                                    <div className="product-placeholder">
                                        <span>{product.category || 'Clothing'}</span>
                                    </div>
                                )}
                            </div>
                            
                            <div className="product-details">
                                <span className="product-category">{product.category || 'Uncategorized'}</span>
                                <h3 className="product-name">{product.name}</h3>
                                <div className="product-footer">
                                    <span className="product-price">
                                        ${product.price !== undefined ? parseFloat(product.price).toFixed(2) : '0.00'}
                                    </span>
                                    <button className="view-details-btn">View Details</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
