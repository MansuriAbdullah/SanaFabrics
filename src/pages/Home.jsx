import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';

const categories = [
  { id: 1, name: 'Bandhani Cotton', color: '#8E443D', image: '/src/assets/images/ai_bandhani_red.png' },
  { id: 2, name: 'Jacquard Suits', color: '#C5A059', image: '/src/assets/images/ai_jacquard_gold.png' },
  { id: 3, name: 'Deeptex Prints', color: '#2C3E50', image: '/src/assets/images/ai_deeptex_floral.png' },
  { id: 4, name: 'Embroidered', color: '#27AE60', image: '/src/assets/images/ai_embroidered_green.png' },
];

const features = [
  { icon: <ShieldCheck size={32} />, title: 'Export Quality', desc: 'Premium grade cotton fabrics' },
  { icon: <Truck size={32} />, title: 'Pan India Delivery', desc: 'Secure shipping to your doorstep' },
  { icon: <Star size={32} />, title: 'Best Designs', desc: 'Curated traditional & modern styles' },
];

const Home = () => {
  return (
    <>
      <Hero />

      {/* Categories Section */}
      <section className="section bg-pattern">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Our Collections</h2>
            <p className="section-desc">Explore the heritage of Indian Cotton</p>
          </div>

          <div className="grid-cols-4">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.id}
                className="category-card card-3d"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="cat-img" style={{ backgroundImage: `url('${cat.image}')`, backgroundColor: cat.color }}></div>
                <h3 className="cat-title">{cat.name}</h3>
                <Link to="/shop" className="cat-link">View Range <ArrowRight size={16} /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-beige)' }}>
        <div className="container">
          <div className="grid-cols-3">
            {features.map((feature, idx) => (
              <div key={idx} className="feature-item text-center">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser - Premium Redesign */}
      <section className="section bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold opacity-10 transform skew-x-12 translate-x-1/2"></div>
        <div className="container relative z-10">
          <div className="about-preview">
            <motion.div
              className="about-content"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="heading-lg text-charcoal">Redefining <span className="text-gold italic">Elegance</span></h2>
              <div className="w-20 h-1 bg-gold mb-6"></div>
              <p className="lead text-dark mb-6">
                Step into the world of <strong>Sana Fabrics</strong>, where tradition meets contemporary fashion.
                Located in the heart of Juhapura, Ahmedabad, we are a heritage brand led by <strong>Abdullah Mansuri</strong>,
                dedicated to bringing you the finest authentic cotton suits.
              </p>
              <p className="mb-8 text-gray-600 block">
                From the timeless weaves of Jacquard to the vibrant patterns of Bandhani, our collections are
                crafted for the woman who deserves nothing but the best.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <Link to="/about" className="premium-btn inline-block">
                  Discover Our Story <ArrowRight size={20} className="ml-2" style={{ display: 'inline', verticalAlign: 'middle' }} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="about-visual relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="absolute inset-0 border-2 border-gold transform translate-x-4 translate-y-4 rounded-sm"></div>
              <img
                src="/src/assets/images/ai_black_jacquard.png"
                alt="Sana Fabrics Premium Collection"
                className="about-home-img relative z-10 rounded-sm shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        .section-title {
          font-family: var(--font-display);
          font-size: 3rem;
          margin-bottom: 0.8rem;
          color: var(--color-charcoal);
        }
        .section-desc {
          color: #666;
          font-family: var(--font-sans);
          font-size: 1.1rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 4rem;
        }
        .mb-5 { margin-bottom: 4rem; }
        
        .category-card {
          background: #fff;
          padding: 1.5rem;
          text-align: center;
          transition: var(--transition-smooth);
          position: relative;
          overflow: hidden;
          border: 1px solid transparent;
        }
        .category-card:hover {
          background: #fff;
          border-color: var(--color-gold);
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }
        .cat-img {
          height: 240px;
          margin-bottom: 1.5rem;
          width: 100%;
          background-size: cover;
          background-position: center top;
          /* stylized clip path */
        }
        .cat-title {
          font-family: var(--font-serif);
          font-size: 1.4rem;
          margin-bottom: 0.8rem;
          color: var(--color-charcoal);
        }
        .cat-link {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--color-gold);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
        }
        
        .feature-item {
          padding: 3rem 2rem;
          background: white;
          border: 1px solid #eaeaea;
          transition: var(--transition-fast);
        }
        .feature-item:hover {
           border-color: var(--color-gold);
           transform: translateY(-5px);
        }
        .feature-icon {
          color: var(--color-gold);
          margin-bottom: 1.5rem;
        }
        .feature-item h3 {
            font-family: var(--font-serif);
            font-size: 1.3rem;
            margin-bottom: 1rem;
        }

        .about-preview {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
          padding: 4rem 0;
        }
        .heading-lg {
            font-family: var(--font-display);
            font-size: 3.5rem;
            line-height: 1.2;
            margin-bottom: 1.5rem;
        }
        .lead {
            font-family: var(--font-serif);
            font-size: 1.3rem;
            line-height: 1.8;
            color: #444;
        }
        .about-home-img {
          width: 100%;
          height: 500px;
          object-fit: cover;
          position: relative;
          z-index: 10;
          box-shadow: var(--shadow-xl);
        }
        
        @media(max-width: 768px) {
          .about-preview { 
              grid-template-columns: 1fr; 
              gap: 3rem;
          }
          .heading-lg { font-size: 2.5rem; }
          .section-title { font-size: 2.2rem; }
        }
      `}</style>
    </>
  );
};

export default Home;
