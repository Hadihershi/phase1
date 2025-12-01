import React from 'react';

const CategoryCard = ({ category, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick(category);
    }
  };

  return (
    <div className="category-card" onClick={handleClick}>
      <div className="category-icon">🛢️</div>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
    </div>
  );
};

export default CategoryCard;
