import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { MessageCircle, ArrowLeft, Ruler, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container pt-20 text-center">
        <h2>Product not found</h2>
        <Link to="/shop" className="premium-btn">Back to Shop</Link>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/917573054279?text=Hi, I am interested in *${encodeURIComponent(product.name)}* (₹${product.price}). Please share more details.`;

  return (
    <div className="pt-20">
      <div className="container section">
        <Link to="/shop" className="back-link"><ArrowLeft size={16} /> Back to Collection</Link>

        <div className="product-detail-grid">
          {/* Image Section */}
          <motion.div
            className="detail-image-container"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="detail-image" style={{ backgroundImage: `url('${product.image}')`, backgroundColor: product.color || '#eee' }}>
              {/* Image placeholder */}
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            className="detail-info"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="detail-cat">{product.category}</span>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-price">₹{product.price}</p>

            <p className="detail-desc">{product.desc}</p>

            <div className="specs-box">
              <div className="spec-item">
                <Info size={20} />
                <div>
                  <strong>Fabric</strong>
                  <p>{product.fabric}</p>
                </div>
              </div>
              <div className="spec-item">
                <Ruler size={20} />
                <div>
                  <strong>Length</strong>
                  <p>{product.length}</p>
                </div>
              </div>
            </div>

            <div className="action-area">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="premium-btn full-width">
                <MessageCircle size={20} /> Inquire / Buy on WhatsApp
              </a>
              <p className="secure-note">
                * We accept payments via UPI, Bank Transfer. Shipping worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .pt-20 { padding-top: 6rem; }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #666;
          margin-bottom: 2rem;
          font-weight: 500;
        }
        .back-link:hover { color: var(--color-charcoal); }

        .product-detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        .detail-image-container {
          background: #f9f9f9;
          border-radius: 4px;
          overflow: hidden;
        }

        .detail-image {
          width: 100%;
          height: 500px;
          background-size: cover;
          background-position: center;
          transition: transform 0.5s;
          cursor: zoom-in;
        }
        .detail-image:hover {
          transform: scale(1.1);
        }

        .detail-cat {
          text-transform: uppercase;
          color: var(--color-gold);
          font-weight: 600;
          letter-spacing: 1px;
        }
        .detail-title {
          font-size: 2.5rem;
          margin: 0.5rem 0 1rem;
        }
        .detail-price {
          font-size: 2rem;
          font-family: var(--font-serif);
          font-weight: 700;
          color: var(--color-charcoal);
          margin-bottom: 1.5rem;
        }
        .detail-desc {
          line-height: 1.8;
          color: #555;
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }

        .specs-box {
          background: var(--color-cream);
          padding: 1.5rem;
          border-radius: 4px;
          margin-bottom: 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .spec-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .spec-item svg {
          color: var(--color-gold);
          margin-top: 3px;
        }
        .spec-item strong {
          display: block;
          color: var(--color-charcoal);
          margin-bottom: 0.2rem;
        }

        .full-width {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.8rem;
          font-size: 1.1rem;
        }
        .secure-note {
          font-size: 0.8rem;
          color: #888;
          margin-top: 1rem;
          text-align: center;
        }

        @media(max-width: 768px) {
          .product-detail-grid { grid-template-columns: 1fr; gap: 2rem; }
          .detail-image { height: 350px; }
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
