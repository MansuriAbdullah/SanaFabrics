import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <h3 className="footer-logo">Sana Fabrics</h3>
                        <p>Premium wholesale cotton suits, delivering elegance and tradition since our inception. Export quality fabrics guaranteed.</p>
                    </div>

                    <div className="footer-col">
                        <h4>Collections</h4>
                        <ul>
                            <li><Link to="/shop">Bandhani Suits</Link></li>
                            <li><Link to="/shop">Jacquard Cotton</Link></li>
                            <li><Link to="/shop">Deeptex Prints</Link></li>
                            <li><Link to="/shop">Lodo Cotton</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Contact Us</h4>
                        <ul className="contact-list">
                            <li>
                                <MapPin size={18} />
                                <span>Juhapura, Ahmedabad, Gujarat, India</span>
                            </li>
                            <li>
                                <Phone size={18} />
                                <span>+91 7573054279</span>
                            </li>
                            <li>
                                <Mail size={18} />
                                <span>info@sanafabrics.in</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Owner</h4>
                        <p className="highlight">Abdullah Mansuri</p>
                        <div className="socials">
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Sana Fabrics. All Rights Reserved.</p>
                </div>
            </div>

            <style>{`
        .footer {
          background-color: var(--color-charcoal);
          color: #ccc;
          padding: 4rem 0 1rem;
          margin-top: 4rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }
        .footer-logo {
          color: var(--color-gold);
          font-family: var(--font-serif);
          font-size: 1.8rem;
          margin-bottom: 1rem;
        }
        .footer-col h4 {
          color: var(--color-cream);
          margin-bottom: 1.2rem;
        }
        .footer-col ul li {
          margin-bottom: 0.8rem;
        }
        .footer-col ul li a:hover {
          color: var(--color-gold);
        }
        .contact-list li {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .highlight {
          color: var(--color-cream);
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .socials {
          display: flex;
          gap: 1rem;
        }
        .socials a {
          color: #ccc;
        }
        .socials a:hover {
          color: var(--color-gold);
        }
        .footer-bottom {
          border-top: 1px solid #333;
          padding-top: 1.5rem;
          text-align: center;
          font-size: 0.9rem;
        }
        
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
