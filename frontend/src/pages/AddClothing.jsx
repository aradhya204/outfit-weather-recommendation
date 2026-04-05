import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function AddClothing() {
  const [formData, setFormData] = useState({
    name: '', category: 'top', color: '', season: 'Any', occasion: 'Casual'
  });
  const [imageFile, setImageFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});
  const handleFileChange = (e) => setImageFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      let imageUrl = '';
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('image', imageFile);
        const res = await api.post('/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        imageUrl = res.data.imageUrl;
      }

      await api.post('/clothing', { ...formData, imageUrl });
      navigate('/wardrobe');
    } catch (err) {
      alert('Failed to add clothing');
      setIsUploading(false);
    }
  };

  return (
    <div className="page-container form-page">
      <h2>Add New Clothing</h2>
      <div className="form-card">
        <form onSubmit={handleSubmit} className="clothing-form">
          <input type="text" name="name" placeholder="Item Name (e.g. Blue Jeans)" value={formData.name} onChange={handleChange} required />
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="top">Top</option>
            <option value="bottom">Bottom</option>
            <option value="shoes">Shoes</option>
          </select>
          <input type="text" name="color" placeholder="Color" value={formData.color} onChange={handleChange} required />
          <input type="text" name="season" placeholder="Season" value={formData.season} onChange={handleChange} />
          <select name="occasion" value={formData.occasion} onChange={handleChange}>
            <option value="Casual">Casual</option>
            <option value="Formal">Formal</option>
            <option value="Party">Party</option>
            <option value="Sport">Sport</option>
          </select>
          <label style={{ color: '#666', fontSize: '0.9rem' }}>Upload Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          <div className="form-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center' }}>
            <button type="submit" className="hero-button" disabled={isUploading}>
              {isUploading ? 'Uploading...' : 'Add to Wardrobe'}
            </button>
            <Link to="/wardrobe" style={{ color: '#555', textDecoration: 'none', fontWeight: 600 }}>Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
