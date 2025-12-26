import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const Shop = () => {
  const [filter, setFilter] = useState('All');

  // Images for the slideshow "video" effect
  const heroImages = [
    '/src/assets/images/ai_bandhani_red.png',
    '/src/assets/images/ai_jacquard_gold.png',
    '/src/assets/images/ai_deeptex_floral.png',
    '/src/assets/images/ai_embroidered_green.png',
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    if (filter === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === filter);
  }, [filter]);

  const categories = ['All', 'Bandhani', 'Jacquard', 'Lodo', 'Deeptex', 'Printed', 'Embroidered'];

  return (
    <div className="shop-page pt-20">
      {/* Immersive Slideshow Header */}
      <div className="page-header">
        {heroImages.map((img, index) => (
          <motion.div
            key={index}
            className="hero-slide"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{
              opacity: index === currentImage ? 1 : 0,
              scale: index === currentImage ? 1 : 1.1,
              zIndex: index === currentImage ? 1 : 0
            }}
            transition={{ duration: 1.5 }}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        <div className="header-overlay"></div>

        <div className="container relative z-10 h-full flex-center flex-col text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-tag"
          >
            New Arrivals
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="page-title text-white"
          >
            The <span className="text-gold italic">Collection</span>
          </motion.h1>
        </div>
      </div>

      <div className="container section">
        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="shop-sidebar">
            <div className="filter-group">
              <h3 className="filter-title"><Filter size={18} /> Categories</h3>
              <ul className="filter-list">
                {categories.map(cat => (
                  <li key={cat}>
                    <button
                      className={filter === cat ? 'active' : ''}
                      onClick={() => setFilter(cat)}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="shop-grid">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </main>
        </div>
      </div>

      <style>{`
        .pt-20 { padding-top: 5rem; }
        .shop-page { background-color: var(--color-cream); min-height: 100vh; }
        
        /* Header styles matching About page */
        .page-header {
            position: relative;
            height: 60vh;
            min-height: 400px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 5rem;
        }

        .hero-slide {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background-size: cover;
            background-position: center top;
        }

        .header-overlay {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.7));
            z-index: 2;
        }

        .page-title {
            font-size: 4.5rem;
            z-index: 10;
            font-family: var(--font-serif);
            line-height: 1;
        }
        
        .section-tag {
            display: inline-block;
            color: var(--color-gold);
            letter-spacing: 4px;
            text-transform: uppercase;
            font-size: 0.9rem;
            margin-bottom: 1rem;
            background: rgba(0,0,0,0.4);
            padding: 0.5rem 1rem;
            border: 1px solid rgba(255,255,255,0.2);
            backdrop-filter: blur(4px);
        }

        .relative { position: relative; }
        .z-10 { z-index: 10; }
        .text-white { color: #fff !important; }
        .text-gold { color: var(--color-gold); }
        .italic { font-style: italic; }
        
        .shop-layout {
          display: grid;
          grid-template-columns: 250px 1fr;
          gap: 4rem;
        }
        
        /* Sidebar Styling */
        .shop-sidebar {
            position: sticky;
            top: 100px;
            height: fit-content;
        }

        .filter-group {
            background: #fff;
            padding: 2rem;
            border: 1px solid #eee;
            border-top: 3px solid var(--color-gold);
        }
        
        .filter-title {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #eee;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .filter-list li {
          margin-bottom: 0.5rem;
        }
        
        .filter-list button {
          background: none;
          font-size: 1rem;
          color: #777;
          text-align: left;
          width: 100%;
          padding: 0.5rem;
          transition: all 0.3s;
          border-left: 2px solid transparent;
        }
        
        .filter-list button:hover, .filter-list button.active {
          color: var(--color-charcoal);
          font-weight: 500;
          padding-left: 1rem;
          border-left-color: var(--color-gold);
          background: var(--color-cream);
        }
        
        .shop-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2.5rem;
        }
        
        @media(max-width: 768px) {
          .shop-layout {
            grid-template-columns: 1fr;
          }
          .shop-sidebar {
            display: none; 
          }
          .page-title { font-size: 3rem; }
        }
      `}</style>
    </div>
  );
};

export default Shop;
