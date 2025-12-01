import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const AdminProducts = () => {
  const { products, setProducts, categories } = useContext(AppContext);
  const [form, setForm] = useState({ id: null, name: '', description: '', image: '', imagePreview: '', price: '', categoryId: '' });
  const [editing, setEditing] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, image: reader.result, imagePreview: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.categoryId) return;

    if (editing) {
      setProducts(products.map(p => p.id === form.id ? { ...form, price: parseFloat(form.price), categoryId: parseInt(form.categoryId) } : p));
      setEditing(false);
    } else {
      setProducts([...products, { ...form, id: Date.now(), price: parseFloat(form.price), categoryId: parseInt(form.categoryId) }]);
    }
    
    setForm({ id: null, name: '', description: '', image: '', imagePreview: '', price: '', categoryId: '' });
  };

  const handleEdit = (prod) => {
    setForm({ ...prod, price: prod.price.toString(), categoryId: prod.categoryId.toString(), imagePreview: prod.image || '' });
    setEditing(true);
  };

  const handleDelete = (prod) => {
    if (window.confirm(`Delete ${prod.name}?`)) {
      setProducts(products.filter(p => p.id !== prod.id));
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setForm({ id: null, name: '', description: '', image: '', imagePreview: '', price: '', categoryId: '' });
  };

  return (
    <div className="admin-products">
      <h2>Manage Products</h2>

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label htmlFor="name">Product Name:</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Super Lube 5W-30" />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <input id="description" name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        </div>

        <div className="form-group">
          <label htmlFor="image">Image:</label>
          <input id="image" type="file" accept="image/*" onChange={handleFileChange} />
          {form.imagePreview && <img src={form.imagePreview} alt="Preview" className="image-preview" />}
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($):</label>
          <input id="price" name="price" type="number" step="0.01" value={form.price} onChange={handleChange} placeholder="29.99" />
        </div>

        <div className="form-group">
          <label htmlFor="categoryId">Category:</label>
          <select id="categoryId" name="categoryId" value={form.categoryId} onChange={handleChange}>
            <option value="">Select category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div className="form-buttons">
          <button type="submit">{editing ? 'Update' : 'Add'}</button>
          {editing && <button type="button" onClick={handleCancel} className="btn-cancel">Cancel</button>}
        </div>
      </form>

      <div className="product-list">
        <h3>Products</h3>
        {products.length > 0 ? (
          products.map(prod => (
            <ProductCard key={prod.id} product={prod} isAdmin={true} onEdit={handleEdit} onDelete={handleDelete} />
          ))
        ) : (
          <p className="no-data">No products.</p>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
