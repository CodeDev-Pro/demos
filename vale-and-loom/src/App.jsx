import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import Categories from './sections/Categories.jsx';
import ProductGrid from './sections/ProductGrid.jsx';
import About from './sections/About.jsx';
import Footer from './components/Footer.jsx';
import Watermark from './components/Watermark.jsx';
import DemoProtection from './components/DemoProtection.jsx';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div id="top">
      <DemoProtection />
      <Watermark />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Categories onSelectCategory={setActiveCategory} />
        <ProductGrid
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <About />
      </main>
      <Footer onSelectCategory={setActiveCategory} />
    </div>
  );
}
