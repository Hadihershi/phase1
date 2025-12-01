import React from 'react';

const ProductCard = ({ product, isAdmin, onEdit, onDelete }) => {
  const handleEdit = () => {
    if (onEdit) onEdit(product);
  };

  const handleDelete = () => {
    if (onDelete) onDelete(product);
  };

  return (
    <div className="product-card">
      {product.image ? (
        <img src={product.image} alt={product.name} className="product-image" />
      ) : (
        <div className="product-image-placeholder">🛢️</div>
      )}
      <h4>{product.name}</h4>
      <p className="product-description">{product.description}</p>
      <div className="product-price">${product.price}</div>
      {isAdmin ? (
        <div className="admin-controls">
          <button onClick={handleEdit} className="btn-edit">Edit</button>
          <button onClick={handleDelete} className="btn-delete">Delete</button>
        </div>
      ) : null}
    </div>
  );
};

export default ProductCard;
