import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import CategoryCard from '../components/CategoryCard';

const AdminCategories = () => {
  const { categories, setCategories } = useContext(AppContext);
  const [form, setForm] = useState({ id: null, name: '', description: '' });
  const [editing, setEditing] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    if (editing) {
      setCategories(categories.map(cat => cat.id === form.id ? { ...form } : cat));
      setEditing(false);
    } else {
      setCategories([...categories, { ...form, id: Date.now() }]);
    }
    
    setForm({ id: null, name: '', description: '' });
  };

  const handleEdit = (category) => {
    setForm(category);
    setEditing(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this category?')) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setForm({ id: null, name: '', description: '' });
  };

  return (
    <div className="admin-categories">
      <h2>Manage Categories</h2>

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label htmlFor="name">Category Name:</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Engine Oils" />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <input id="description" name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        </div>

        <div className="form-buttons">
          <button type="submit">{editing ? 'Update' : 'Add'}</button>
          {editing && <button type="button" onClick={handleCancel} className="btn-cancel">Cancel</button>}
        </div>
      </form>

      <div className="category-list">
        <h3>Categories</h3>
        {categories.length > 0 ? (
          categories.map(cat => (
            <div key={cat.id} className="category-item">
              <CategoryCard category={cat} />
              <div className="item-actions">
                <button onClick={() => handleEdit(cat)} className="btn-edit">Edit</button>
                <button onClick={() => handleDelete(cat.id)} className="btn-delete">Delete</button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-data">No categories.</p>
        )}
      </div>
    </div>
  );
};

export default AdminCategories;
