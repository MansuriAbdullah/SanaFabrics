import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  // const whatsappUrl = `https://wa.me/917573054279?text=I'm interested in buying ${encodeURIComponent(product.name)} - Price: ₹${product.price}`;

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
    >
      <div className="product-image" style={{ backgroundImage: `url('${product.image}')`, backgroundColor: product.color || '#eee' }}>
        {/* Placeholder for image */}
        <div className="overlay">
          <Link to={`/product/${product.id}`} className="quick-btn">
            <Eye size={18} /> View Details
          </Link>
        </div>
      </div>
      <div className="product-info">
        <span className="product-cat">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">₹{product.price}</p>
      </div>

      <style>{`
        .product-card {
          background: #fff;
          transition: 0.3s;
        }
        .product-image {
          height: 350px;
          width: 100%;
          position: relative;
          background-size: cover;
          background-position: center;
          overflow: hidden;
        }
        .overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: 0.3s;
        }
        .product-image:hover .overlay {
          opacity: 1;
        }
        .quick-btn {
          background: #fff;
          color: var(--color-charcoal);
          padding: 0.8rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          border-radius: 2px;
        }
        .quick-btn:hover {
          background: var(--color-gold);
        }
        .product-info {
          padding: 1rem 0;
        }
        .product-cat {
          font-size: 0.8rem;
          color: #888;
          text-transform: uppercase;
        }
        .product-name {
          font-family: var(--font-display);
          font-size: 1.2rem;
          margin: 0.5rem 0 0.3rem;
          letter-spacing: 0.5px;
          color: var(--color-charcoal);
        }
        .product-price {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--color-gold-hover);
          letter-spacing: 1px;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductCard;
