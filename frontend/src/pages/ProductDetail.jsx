import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get('/products');
      const found = response.data.find((p) => p.id.toString() === id);
      if (found) {
        setProduct(found);
      } else {
        setError('Product not found');
      }
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch product');
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to add to cart');
      navigate('/login');
      return;
    }

    try {
      await api.post(`/cart?productId=${product.id}`);
      alert('Added to cart!');
    } catch (err) {
      console.error('Failed to add to cart', err);
      alert('Failed to add to cart');
    }
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <img src={product.imageUrl} alt={product.name} className="large-image" />
        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="category">{product.category}</p>
          <p className="price">${product.price}</p>
          <p className="description">
            Perfect for {product.weatherType} weather. High-quality material and stylish design.
          </p>
          <button onClick={handleAddToCart} className="add-to-cart-btn">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
