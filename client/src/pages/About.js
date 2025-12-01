import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

const About = () => {
  const { categories } = useContext(AppContext);
  const [name] = useState('Car Oil Company');

  return (
    <div className="about-page">
      <h2>About {name}</h2>
      <div className="about-content">
        <p>
          {name} has been a leading provider of premium automotive oils and fluids for over 30 years. 
          We are dedicated to delivering the highest quality products that keep your vehicle running smoothly.
        </p>
        <h3>Our Mission</h3>
        <p>
          To provide drivers with reliable, high-performance oils that extend engine life and optimize vehicle performance.
        </p>
        <h3>Why Choose Us?</h3>
        <ul>
          <li>✅ Premium quality products tested to the highest standards</li>
          <li>✅ Expert technical support and guidance</li>
          <li>✅ Environmentally responsible formulations</li>
          <li>✅ Trusted by professionals and enthusiasts worldwide</li>
          <li>✅ Competitive pricing without compromising quality</li>
        </ul>
        <h3>Our Commitment</h3>
        <p>
          We are committed to innovation, sustainability, and customer satisfaction.
        </p>
        {categories.length > 0 && (
          <p>We offer {categories.length} product categories.</p>
        )}
      </div>
    </div>
  );
};

export default About;
