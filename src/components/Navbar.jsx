import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    setIsSearchOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        <Link to="/" className="logo">
          <img src="/src/assets/images/logo_placeholder.png" alt="Sana Fabrics" className="logo-img" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }} />
          <span className="logo-text" style={{ display: 'none' }}>Sana Fabrics</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Collection</Link></li>
          <li><Link to="/about">Our Story</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* Icons */}
        <div className="nav-icons">
          {/* Search Bar Overlay */}
          <div className={`search-bar-container ${isSearchOpen ? 'active' : ''}`}>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </form>
          </div>

          <a href="tel:+917573054279" className="icon-link" aria-label="Call Us">
            <Phone size={20} />
          </a>
          <button className="icon-btn" aria-label="Search" onClick={() => setIsSearchOpen(!isSearchOpen)}>
            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          <Link to="/cart" className="icon-link" aria-label="Cart">
            <ShoppingBag size={20} />
          </Link>

          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
        <ul className="mobile-links">
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/shop" onClick={() => setIsOpen(false)}>Collection</Link></li>
          <li><Link to="/about" onClick={() => setIsOpen(false)}>Our Story</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
        </ul>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.2rem 0;
          transition: all 0.4s ease;
          color: var(--color-charcoal);
        }

        .navbar.scrolled {
          background: rgba(255, 251, 245, 0.95);
          backdrop-filter: blur(10px);
          padding: 0.8rem 0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          position: relative;
        }

        .logo {
            display: flex;
            align-items: center;
        }

        /* Fallback text logo if image fails */
        .logo-text {
            font-family: var(--font-serif);
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--color-charcoal);
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .logo-img {
            height: 50px;
            object-fit: contain;
        }

        .nav-links {
          display: flex;
          gap: 3rem;
          align-items: center;
        }

        .nav-links a {
          font-family: var(--font-serif); 
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 600;
          position: relative;
          padding: 5px 0;
          color: var(--color-charcoal);
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--color-gold);
          transition: var(--transition-fast);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-icons {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          position: relative;
        }

        .icon-btn, .icon-link {
          background: none;
          color: var(--color-charcoal);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: color 0.3s;
        }

        .icon-btn:hover, .icon-link:hover {
          color: var(--color-gold);
          transform: translateY(-2px);
        }

        /* Search Bar */
        .search-bar-container {
            position: absolute;
            right: 100%; 
            top: 50%;
            transform: translateY(-50%);
            margin-right: 15px;
            width: 0;
            overflow: hidden;
            transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            background: rgba(255,255,255,0.95);
            border-radius: 4px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }
        
        .search-bar-container.active {
            width: 220px;
            border: 1px solid var(--color-gold);
            padding: 2px;
        }

        .search-input {
            width: 100%;
            padding: 0.4rem 0.8rem;
            border: none;
            outline: none;
            background: transparent;
            font-family: var(--font-sans);
            font-size: 0.9rem;
        }

        .mobile-toggle {
          display: none;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: var(--color-cream);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: var(--transition-fast);
          transform: translateY(-20px);
        }

        .mobile-menu.active {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
        }

        .mobile-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
        }

        .mobile-links a {
          font-family: var(--font-serif);
          font-size: 2.2rem;
          color: var(--color-charcoal);
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .mobile-links a:hover {
            color: var(--color-gold);
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
          .search-bar-container.active {
            width: 160px;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
