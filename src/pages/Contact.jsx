import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div className="pt-20 bg-cream min-h-screen">
      <div className="page-header relative">
        <div className="header-overlay"></div>
        <div className="container text-center relative z-10">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="page-title text-white"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="page-subtitle text-white/90"
          >
            We'd love to hear from you
          </motion.p>
        </div>
      </div>

      <div className="container section">
        <div className="contact-wrapper">
          <motion.div
            className="contact-info"
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-md">Get In Touch</h2>
            <div className="divider-gold"></div>
            <p className="mb-4 lead">
              For inquiries, bulk orders, or any questions, please reach out to us.
              We are located in the heart of Ahmedabad's textile hub.
            </p>

            <div className="contact-cards">
              <div className="card-item glass">
                <div className="icon-box"><Phone size={24} /></div>
                <div>
                  <h3>Call Us</h3>
                  <p><a href="tel:+917573054279" className="hover-gold">+91 7573054279</a></p>
                </div>
              </div>

              <div className="card-item glass">
                <div className="icon-box"><MessageCircle size={24} /></div>
                <div>
                  <h3>WhatsApp</h3>
                  <p><a href="https://wa.me/917573054279" target="_blank" className="hover-gold">+91 7573054279</a></p>
                </div>
              </div>

              <div className="card-item glass">
                <div className="icon-box"><MapPin size={24} /></div>
                <div>
                  <h3>Visit Us</h3>
                  <p>Sana Fabrics, Juhapura,<br />Ahmedabad, Gujarat, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="map-container"
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14686.296924403369!2d72.50290945!3d22.99042255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b279213193f%3A0x63259858342721f8!2sJuhapura%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1703649000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>

      <style>{`
        .pt-20 { padding-top: 5rem; }
        .bg-cream { background-color: var(--color-cream); }
        .min-h-screen { min-height: 100vh; }
        
        .page-header {
          padding: 6rem 0;
          background-image: url('/src/assets/images/hero_bg.png');
          background-size: cover;
          background-position: center;
          position: relative;
        }
        .header-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.5);
        }
        .relative { position: relative; }
        .z-10 { z-index: 10; }
        .text-white { color: #fff !important; }
        .text-white\/90 { color: rgba(255,255,255,0.9); }
        
        .page-title {
            font-size: 4rem;
            font-family: var(--font-serif);
            margin-bottom: 0.5rem;
        }
        .page-subtitle {
            font-size: 1.2rem;
            letter-spacing: 2px;
            text-transform: uppercase;
        }

        .heading-md {
            font-size: 2.5rem;
            color: var(--color-charcoal);
            margin-bottom: 1rem;
        }
        .divider-gold {
            width: 60px;
            height: 3px;
            background: var(--color-gold);
            margin-bottom: 2rem;
        }
        .lead { font-size: 1.15rem; color: #555; line-height: 1.6; }

        .contact-wrapper {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }
        .mb-4 { margin-bottom: 2rem; }
        
        .contact-cards {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .card-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 2rem;
          background: rgba(255,255,255,0.8);
          border: 1px solid rgba(255,255,255,0.5);
          transition: 0.3s;
        }
        
        .card-item:hover {
          transform: translateX(10px);
          background: #fff;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          border-left: 4px solid var(--color-gold);
        }
        
        .icon-box {
          background: var(--color-charcoal);
          padding: 1rem;
          border-radius: 50%;
          color: var(--color-gold);
          display: flex;
        }
        
        .card-item h3 {
          font-size: 1.1rem;
          margin-bottom: 0.2rem;
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 1px;
          color: #888;
        }
        
        .card-item p {
            font-size: 1.2rem;
            font-family: var(--font-serif);
            color: var(--color-charcoal);
        }
        
        .hover-gold:hover { color: var(--color-gold); }
        
        .map-container {
            height: 500px;
            border: 10px solid #fff;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .map-container iframe {
          filter: grayscale(0.2);
          transition: 0.5s;
        }
        .map-container iframe:hover {
          filter: grayscale(0);
        }
        
        @media(max-width: 768px) {
          .contact-wrapper { grid-template-columns: 1fr; gap: 3rem; }
          .page-title { font-size: 3rem; }
        }
      `}</style>
    </div>
  );
};

export default Contact;
