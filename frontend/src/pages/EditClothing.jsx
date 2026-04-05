import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function EditClothing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', category: 'top', color: '', season: 'Any', occasion: 'Casual', imageUrl: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      const res = await api.get('/clothing');
      const item = res.data.find(c => c._id === id);
      if (item) setFormData(item);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});
  const handleFileChange = (e) => setImageFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      let updatedUrl = formData.imageUrl;
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('image', imageFile);
        const res = await api.post('/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        updatedUrl = res.data.imageUrl;
      }

      await api.put(`/clothing/${id}`, { ...formData, imageUrl: updatedUrl });
      navigate('/wardrobe');
    } catch (err) {
      alert('Failed to update clothing');
      setIsUploading(false);
    }
  };

  return (
    <div className="page-container form-page">
      <h2>Edit Clothing</h2>
      <div className="form-card">
        <form onSubmit={handleSubmit} className="clothing-form">
          <input type="text" name="name" placeholder="Item Name" value={formData.name} onChange={handleChange} required />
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
          <label style={{ color: '#666', fontSize: '0.9rem' }}>Upload New Image (Optional)</label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {formData.imageUrl && !imageFile && (
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
               <img src={formData.imageUrl} alt="current" style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: '10px' }} />
               <p style={{ fontSize: '0.8rem', color: '#888' }}>Current Image</p>
            </div>
          )}
          <div className="form-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center' }}>
            <button type="submit" className="hero-button" disabled={isUploading}>
              {isUploading ? 'Updating...' : 'Save Changes'}
            </button>
            <Link to="/wardrobe" style={{ color: '#555', textDecoration: 'none', fontWeight: 600 }}>Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
