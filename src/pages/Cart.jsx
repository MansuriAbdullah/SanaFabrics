import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
    // Placeholder for cart logic (can be expanded to use localStorage/Context later)
    const [cartItems, setCartItems] = useState([]);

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
                        Your Bag
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="page-subtitle text-white/90"
                    >
                        Review your selected items
                    </motion.p>
                </div>
            </div>

            <div className="container section">
                {cartItems.length === 0 ? (
                    <motion.div
                        className="empty-cart text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="empty-icon">
                            <ShoppingBag size={64} strokeWidth={1} />
                        </div>
                        <h2 className="heading-md">Your Shopping Bag is Empty</h2>
                        <p className="mb-4 lead">Looks like you haven't added any cotton suits yet.</p>
                        <Link to="/shop" className="premium-btn">
                            Start Shopping <ArrowRight size={18} className="ml-2" />
                        </Link>
                    </motion.div>
                ) : (
                    <div className="cart-content">
                        {/* Cart items listing would go here */}
                        <p>Items will appear here.</p>
                    </div>
                )}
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
                
                .empty-cart {
                    padding: 4rem 2rem;
                    background: #fff;
                    border: 1px solid #eee;
                    border-top: 4px solid var(--color-gold);
                    max-width: 600px;
                    margin: 0 auto;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.05);
                }
                
                .empty-icon {
                    color: var(--color-gold);
                    margin-bottom: 2rem;
                    display: inline-flex;
                    padding: 2rem;
                    background: var(--color-cream);
                    border-radius: 50%;
                }
                
                .heading-md {
                    font-size: 2rem;
                    margin-bottom: 1rem;
                    color: var(--color-charcoal);
                }
                
                .lead {
                    font-size: 1.1rem;
                    color: #666;
                    margin-bottom: 2rem;
                }
                
                .mb-4 { margin-bottom: 2rem; }
                .ml-2 { margin-left: 0.5rem; }
                
                .premium-btn {
                    display: inline-flex;
                    align-items: center;
                    background: var(--color-gold);
                    color: #fff;
                    padding: 0.8rem 2rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-weight: 600;
                    transition: 0.3s;
                }
                .premium-btn:hover {
                    background: var(--color-charcoal);
                    color: var(--color-gold);
                }
                
                @media(max-width: 768px) {
                  .page-title { font-size: 3rem; }
                }
            `}</style>
        </div>
    );
};

export default Cart;
