import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { categories, loadCategories, products, loadProducts } = useContext(AppContext);

  useEffect(() => {
    loadCategories([
      { id: 1, name: 'Engine Oils', description: 'High-performance oils for all engine types' },
      { id: 2, name: 'Gear Oils', description: 'Premium protection for transmissions' },
      { id: 3, name: 'Brake Fluids', description: 'Reliable braking performance' }
    ]);

    loadProducts([
      { id: 1, name: 'Super Lube 5W-30', description: 'Premium synthetic engine oil', image: '/logo192.png', price: 29.99, categoryId: 1 },
      { id: 2, name: 'Gear Master Pro', description: 'Advanced gear oil', image: '/logo192.png', price: 34.99, categoryId: 2 },
      { id: 3, name: 'Ultra Brake DOT 4', description: 'High-performance brake fluid', image: '/logo192.png', price: 19.99, categoryId: 3 }
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to Car Oil Company</h1>
        <p>High-Performance Oils for Every Vehicle</p>
        <p className="hero-subtitle">Premium Quality • Expert Solutions • Trusted Performance</p>
      </section>

      <section className="categories-preview">
        <h2>Our Oil Categories</h2>
        <div className="category-list">
          {categories.length > 0 ? (
            categories.map(cat => <CategoryCard key={cat.id} category={cat} />)
          ) : (
            <p>No categories found.</p>
          )}
        </div>
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="product-list">
          {products.length > 0 ? (
            products.slice(0, 3).map(prod => <ProductCard key={prod.id} product={prod} />)
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
