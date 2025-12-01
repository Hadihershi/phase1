import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const loadCategories = (data) => setCategories(data);
  const loadProducts = (data) => setProducts(data);

  return (
    <AppContext.Provider 
      value={{ 
        categories, 
        setCategories, 
        loadCategories, 
        products, 
        setProducts, 
        loadProducts 
      }}
    >
      {children}
    </AppContext.Provider>
  );
};




