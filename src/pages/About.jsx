import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, TrendingUp } from 'lucide-react';

const About = () => {
  // Images for the slideshow "video" effect
  const heroImages = [
    '/src/assets/images/story_tradition.png',
    '/src/assets/images/story_craft.png',
    '/src/assets/images/story_texture.png',
    '/src/assets/images/ai_turquoise_print.png',
  ];

  const [currentImage, setCurrentImage] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="about-page">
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
            Est. 2010
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="page-title text-white"
          >
            The Art of <br /> <span className="text-gold italic">Indian Elegance</span>
          </motion.h1>
        </div>
      </div>

      <div className="container section relative">
        {/* Intro Section - Magazine Style */}
        <div className="about-grid mb-5">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-lg">Weaving Tradition <br /> into <span className="text-gold">Every Thread</span></h2>
            <div className="divider-gold"></div>
            <p className="lead text-dark">
              Sana Fabrics is more than a brand; it is a celebration of India's rich textile heritage. Located in the heart of Ahmedabad, we curate the finest cottons that tell a story of craftsmanship and culture.
            </p>
            <p>
              From the intricate tie-dye patterns of <strong>Bandhani</strong> to the royal weaves of <strong>Jacquard</strong>, our collection is handpicked for the modern woman who values authenticity. Under the visionary leadership of <strong>Abdullah Mansuri</strong>, we have grown from a local shop to a trusted name in wholesale fashion.
            </p>

            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-num">15+</span>
                <span className="stat-label">Years of Trust</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">5k+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">100%</span>
                <span className="stat-label">Authentic</span>
              </div>
            </div>
          </motion.div>

          <div className="about-visuals">
            <div className="img-stack">
              <motion.img
                src="/src/assets/images/story_craft.png"
                alt="Handloom Craft"
                className="stack-img img-1"
                whileHover={{ scale: 1.02 }}
              />
              <motion.img
                src="/src/assets/images/story_tradition.png"
                alt="Colorful Tradition"
                className="stack-img img-2"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* Values Section - Glassmorphism */}
        <div className="values-section mb-5">
          <div className="text-center mb-4">
            <span className="section-tag-dark">Our Philosophy</span>
            <h2 className="heading-md">The Sana Promise</h2>
          </div>

          <div className="grid-cols-3">
            {[
              { icon: Award, title: "Premium Quality", text: "Uncompromising thread count and color fastness in every meter." },
              { icon: Users, title: "Customer First", text: "Building lasting relationships through transparency and care." },
              { icon: TrendingUp, title: "Modern Design", text: "Blending timeless traditions with contemporary fashion trends." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="value-card glass"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <item.icon size={36} className="text-gold mb-3" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Founder Section - Premium Profile */}
        <div className="founder-section">
          <div className="founder-card glass">
            <div className="founder-img-wrapper">
              <img src="/src/assets/images/owner.jpg" alt="Abdullah Mansuri" className="founder-img" />
              <div className="founder-circle"></div>
            </div>
            <div className="founder-info">
              <span className="role">Visionary & Founder</span>
              <h3 className="founder-name">Abdullah Mansuri</h3>
              <p className="quote">"My vision is to make premium Indian cotton accessible to everyone, ensuring that our rich textile heritage continues to thrive in every wardrobe."</p>
              <img src="/images/signature.png" alt="" className="signature-placeholder opacity-50" style={{ height: '40px', marginTop: '1rem', display: 'none' }} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
                .about-page {
                    background-color: var(--color-cream);
                    min-height: 100vh;
                }

                /* Header with Slideshow */
                .page-header {
                    position: relative;
                    height: 70vh;
                    min-height: 500px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 6rem;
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
                    background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6));
                    z-index: 2;
                }

                .page-title {
                    font-size: 5rem;
                    line-height: 1.1;
                    z-index: 10;
                    font-family: var(--font-serif);
                    color: white; 
                    text-shadow: 0 4px 6px rgba(0,0,0,0.3);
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
                
                .section-tag-dark {
                    display: inline-block;
                    color: var(--color-gold);
                    letter-spacing: 3px;
                    text-transform: uppercase;
                    font-size: 0.8rem;
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                }

                .heading-lg {
                    font-size: 3rem;
                    color: var(--color-charcoal);
                    line-height: 1.2;
                    margin-bottom: 1.5rem;
                }
                
                .heading-md {
                    font-size: 2.5rem;
                    color: var(--color-charcoal);
                    margin-bottom: 3rem;
                }

                /* Text & Content */
                .about-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 6rem;
                    align-items: center;
                }

                .divider-gold {
                    width: 80px;
                    height: 3px;
                    background: var(--color-gold);
                    margin-bottom: 2rem;
                }

                .lead {
                    font-size: 1.2rem;
                    line-height: 1.8;
                    margin-bottom: 1.5rem;
                    font-weight: 400;
                }

                /* Stats */
                .stats-row {
                    display: flex;
                    gap: 4rem;
                    margin-top: 3rem;
                    padding-top: 2rem;
                    border-top: 1px solid rgba(0,0,0,0.05);
                }

                .stat-num {
                    display: block;
                    font-size: 2.5rem;
                    font-weight: 700;
                    color: var(--color-gold);
                    font-family: var(--font-serif);
                    line-height: 1;
                }

                .stat-label {
                    font-size: 0.8rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    color: #666;
                    margin-top: 0.5rem;
                    display: block;
                }

                /* Visuals Stack */
                .img-stack {
                    position: relative;
                    height: 500px;
                }

                .stack-img {
                    position: absolute;
                    border-radius: 2px;
                    box-shadow: var(--shadow-xl);
                    object-fit: cover;
                }

                .img-1 {
                    width: 70%;
                    height: 80%;
                    top: 0;
                    left: 0;
                    z-index: 1;
                }

                .img-2 {
                    width: 60%;
                    height: 60%;
                    bottom: 0;
                    right: 0;
                    z-index: 2;
                    border: 8px solid var(--color-cream);
                }

                /* Values */
                .value-card {
                    padding: 3rem 2rem;
                    text-align: center;
                    border-top: 3px solid transparent;
                    transition: var(--transition-smooth);
                }
                
                .value-card:hover {
                    border-top-color: var(--color-gold);
                }

                /* Founder */
                .founder-section {
                    margin-top: 6rem;
                    padding-bottom: 6rem;
                    display: flex;
                    justify-content: center;
                }

                .founder-card {
                    display: flex;
                    align-items: center;
                    gap: 4rem;
                    padding: 4rem;
                    max-width: 1000px;
                    width: 100%;
                    background: linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,251,245,0.8));
                }

                .founder-img-wrapper {
                    position: relative;
                    flex-shrink: 0;
                }

                .founder-img {
                    width: 200px;
                    height: 200px;
                    border-radius: 50%;
                    object-fit: cover;
                    position: relative;
                    z-index: 2;
                }

                .founder-circle {
                    position: absolute;
                    top: -10px;
                    left: -10px;
                    width: 220px;
                    height: 220px;
                    border: 1px solid var(--color-gold);
                    border-radius: 50%;
                    z-index: 1;
                }

                .role {
                    display: block;
                    color: var(--color-gold);
                    font-size: 0.85rem;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    margin-bottom: 0.5rem;
                }

                .founder-name {
                    font-size: 2rem;
                    margin-bottom: 1.5rem;
                }

                .quote {
                    font-family: var(--font-serif);
                    font-size: 1.3rem;
                    font-style: italic;
                    color: #444;
                    line-height: 1.6;
                }

                @media (max-width: 768px) {
                    .page-title { font-size: 3rem; }
                    .about-grid, .stats-row { 
                        grid-template-columns: 1fr; 
                        flex-direction: column;
                         gap: 3rem;
                    }
                    .img-1 { width: 100%; position: relative; }
                    .img-2 { display: none; }
                    .img-stack { height: auto; margin-bottom: 2rem; }
                    .founder-card { flex-direction: column; text-align: center; padding: 2rem; }
                }
            `}</style>
    </div>
  );
};

export default About;
