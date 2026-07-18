import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/cards';

function App() {
  const [cards, setCards] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', category: '' });
  const [editingId, setEditingId] = useState(null);

  // Fetch all cards 
  const fetchCards = async () => {
    try {
      const response = await axios.get(API_URL);
      setCards(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create & Update Card 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return alert("Please fill fields");

    try {
      if (editingId) {
        // Update operation
        await axios.put(`${API_URL}/${editingId}`, formData);
        setEditingId(null);
      } else {
        // Create operation
        await axios.post(API_URL, formData);
      }
      setFormData({ title: '', description: '', category: '' });
      fetchCards(); // Refresh UI
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  // editing
  const handleEdit = (card) => {
    setEditingId(card._id);
    setFormData({ title: card.title, description: card.description, category: card.category });
  };

  // Delete Card 
  const handleDelete = async (_id) => {
    if (window.confirm("Are you sure you want to delete this card?")) {
      try {
        await axios.delete(`${API_URL}/${_id}`);
        fetchCards();
      } catch (error) {
        console.error("Error deleting card:", error);
      }
    }
  };

  return (
    <div className="container">
      <h1>Course Management Dashboard</h1>


      <form onSubmit={handleSubmit} className="card-form">
        <h3>{editingId ? "Edit Card Details" : "Add New Card"}</h3>
        <input
          type="text" name="title" placeholder="Course Title"
          value={formData.title} onChange={handleChange}
        />
        <input
          type="text" name="description" placeholder="Description"
          value={formData.description} onChange={handleChange}
        />
        <input
          type="text" name="category" placeholder="Category (e.g. Frontend)"
          value={formData.category} onChange={handleChange}
        />
        <button type="submit">{editingId ? "Update Card" : "Add Card"}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ title: '', description: '', category: '' }); }}>Cancel</button>}
      </form>


      <div className="card-grid">
        {cards.map((card) => (
          <div key={card._id} className="card">
            <span className="badge">{card.category || 'General'}</span>
            <h2>{card.title}</h2>
            <p>{card.description}</p>
            <div className="card-actions">
              <button className="btn-edit" onClick={() => handleEdit(card)}>Edit</button>
              <button className="btn-delete" onClick={() => handleDelete(card._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;