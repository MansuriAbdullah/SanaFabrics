import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/917573054279"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} />
            <span className="tooltip">Chat with us</span>

            <style>{`
        .whatsapp-float {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background-color: #25D366;
          color: white;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
          z-index: 100;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .whatsapp-float:hover {
          transform: scale(1.1);
        }

        .tooltip {
          position: absolute;
          right: 70px;
          background: #fff;
          color: #333;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-size: 0.8rem;
          font-weight: 600;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          opacity: 0;
          visibility: hidden;
          transition: 0.3s;
          white-space: nowrap;
        }

        .whatsapp-float:hover .tooltip {
          opacity: 1;
          visibility: visible;
          right: 75px;
        }
      `}</style>
        </a>
    );
};

export default WhatsAppButton;
