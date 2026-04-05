import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Cart.css';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch cart items on mount
    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            setLoading(true);
            // Uses the central api service which automatically injects the JWT token
            const response = await api.get('/cart');
            
            // Adjust this based on your Spring Boot response structure
            // Sometimes it's response.data, sometimes response.data.items
            const items = response.data.items || response.data || [];
            setCartItems(Array.isArray(items) ? items : []);
            setError(null);
        } catch (err) {
            console.error('Failed to fetch cart:', err);
            setError(err.response?.data?.message || 'Unable to load your cart.');
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveItem = async (itemId) => {
        try {
            // Optimistic UI update can be applied here if preferred.
            // For accuracy, we delete from backend then update state.
            await api.delete(`/cart/${itemId}`);
            
            // Remove the item from the local state to avoid an extra API call
            setCartItems(prevItems => prevItems.filter(item => item.id !== itemId && item._id !== itemId));
        } catch (err) {
            console.error('Failed to remove item:', err);
            alert('Could not remove the item. Please try again.');
        }
    };

    // Calculate total price defensively
    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = parseFloat(item.price) || 0;
            // Assuming quantity is 1 if not specified
            const qty = parseInt(item.quantity) || 1;
            return total + (price * qty);
        }, 0);
    };

    if (loading && cartItems.length === 0) {
        return (
            <div className="cart-container center-content">
                <div className="cart-spinner"></div>
                <p>Loading your cart...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="cart-container center-content error-state">
                <div className="error-icon">🛒❌</div>
                <h2>Oops!</h2>
                <p>{error}</p>
                <button onClick={fetchCart} className="retry-btn">Try Again</button>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <header className="cart-header">
                <h1>Your Shopping Cart</h1>
            </header>

            {cartItems.length === 0 ? (
                <div className="cart-empty">
                    <div className="empty-cart-icon">🎒</div>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added any outfits yet.</p>
                    <Link to="/" className="shop-now-btn">Start Shopping</Link>
                </div>
            ) : (
                <div className="cart-content">
                    <div className="cart-items">
                        {cartItems.map((item, index) => (
                            <div key={item.id || item._id || index} className="cart-item">
                                <div className="item-image-placeholder">
                                    {item.imageUrl ? (
                                        <img src={item.imageUrl} alt={item.name} />
                                    ) : (
                                        <span>{item.category || 'Item'}</span>
                                    )}
                                </div>
                                <div className="item-details">
                                    <h3 className="item-name">{item.name || 'Unnamed Product'}</h3>
                                    <p className="item-price">
                                        ${parseFloat(item.price || 0).toFixed(2)}
                                        {item.quantity > 1 && <span className="item-qty"> x {item.quantity}</span>}
                                    </p>
                                </div>
                                <button 
                                    className="remove-btn" 
                                    onClick={() => handleRemoveItem(item.id || item._id)}
                                    aria-label="Remove item"
                                >
                                    🗑️ Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Order Summary</h2>
                        <div className="summary-row">
                            <span>Subtotal ({cartItems.length} items)</span>
                            <span>${calculateTotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className="free-shipping">Free</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-row total-row">
                            <span>Total</span>
                            <span>${calculateTotal().toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn">Proceed to Checkout</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
