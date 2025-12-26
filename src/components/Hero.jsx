import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ClothSimulation from './ClothSimulation';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <ClothSimulation />
          </Suspense>
        </Canvas>
      </div>

      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="subtitle">Premium Wholesale Collection</h2>
          <h1 className="title">Experience the Finest <br /> <span className="gold-text">Cotton Fabrics</span></h1>
          <p className="description">
            Discover our exclusive range of Bandhani, Jacquard, Deeptex, and Embroidered Cotton Suits.
            Crafted for elegance, designed for comfort.
          </p>

          <div className="btn-group">
            <Link to="/shop" className="premium-btn">
              Explore Collection
            </Link>
          </div>
        </motion.div>
      </div>

      <style>{`
        .hero {
          position: relative;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          overflow: hidden;
          background-image: url('/src/assets/images/hero_bg.png');
          background-size: cover;
          background-position: center;
        }

        .hero-overlay {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(90deg, rgba(255,250,240,0.9) 0%, rgba(255,250,240,0.7) 50%, rgba(255,250,240,0.4) 100%);
            z-index: 1;
        }
        
        .canvas-container {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 2;
            opacity: 0.6;
            pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 10;
          max-width: 900px;
          padding-left: 2rem;
          margin-top: 60px; /* Added to clear the fixed navbar */
        }

        .subtitle {
          font-family: var(--font-sans);
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 4px;
          color: var(--color-charcoal);
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .title {
          font-size: 5rem;
          margin-bottom: 1.5rem;
          color: var(--color-charcoal);
          font-family: var(--font-display); /* Ensure using the premium font */
        }

        .description {
          font-size: 1.2rem;
          line-height: 1.6;
          color: #4a4a4a;
          margin-bottom: 2.5rem;
          max-width: 500px;
        }

        .btn-group {
          display: flex;
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .title {
            font-size: 3rem;
          }
          .hero-content {
            padding: 0 var(--spacing-md);
            text-align: center;
            margin: 80px auto 0; /* Adjust for mobile navbar */
          }
          .hero {
             justify-content: center;
          }
          .description, .btn-group {
            margin-left: auto;
            margin-right: auto;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
