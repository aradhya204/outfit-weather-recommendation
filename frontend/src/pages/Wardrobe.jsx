import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Wardrobe() {
  const [clothes, setClothes] = useState([]);
  const [filters, setFilters] = useState({ category: '', color: '', season: '' });

  useEffect(() => {
    fetchClothes();
  }, []);

  const fetchClothes = async () => {
    try {
      const res = await api.get('/clothing');
      setClothes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await api.delete(`/clothing/${id}`);
      setClothes(clothes.filter(c => c._id !== id));
    } catch (err) {
      alert('Delete failed');
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value.toLowerCase() });
  };

  const filteredClothes = clothes.filter(item => {
    return (
      (filters.category === '' || item.category === filters.category) &&
      (filters.color === '' || item.color.toLowerCase().includes(filters.color)) &&
      (filters.season === '' || item.season.toLowerCase().includes(filters.season))
    );
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>My Wardrobe</h2>
        <Link to="/add-clothing" className="hero-button">Add Item</Link>
      </div>

      <div className="filter-bar" style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        <select name="category" onChange={handleFilterChange} style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid #ddd', minWidth: '150px', flex: 1, fontFamily: 'Inter' }}>
          <option value="">All Types</option>
          <option value="top">Top</option>
          <option value="bottom">Bottom</option>
          <option value="shoes">Shoes</option>
        </select>
        <input type="text" name="color" placeholder="Filter by color..." onChange={handleFilterChange} style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid #ddd', minWidth: '150px', flex: 1, fontFamily: 'Inter' }} />
        <input type="text" name="season" placeholder="Filter by season..." onChange={handleFilterChange} style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid #ddd', minWidth: '150px', flex: 1, fontFamily: 'Inter' }} />
      </div>

      <div className="clothing-grid">
        {filteredClothes.length === 0 ? <p className="empty-state">No clothes found matching your filters.</p> : filteredClothes.map(item => (
          <div key={item._id} className="clothing-card">
            {item.imageUrl ? <img src={item.imageUrl} alt={item.name} /> : <div className="clothing-placeholder" />}
            <div className="clothing-info">
              <h3>{item.name}</h3>
              <p>Type: <span>{item.category}</span></p>
              <p>Color: <span>{item.color}</span></p>
              <p>Season: <span>{item.season}</span></p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <Link to={`/edit-clothing/${item._id}`} className="hero-button" style={{ flex: 1, padding: '0.6rem', textAlign: 'center', fontSize: '0.9rem', boxShadow: 'none' }}>Edit</Link>
                <button className="delete-btn" style={{ flex: 1, marginTop: 0 }} onClick={() => handleDelete(item._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
