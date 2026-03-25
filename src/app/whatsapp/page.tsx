'use client';

import { useEffect, useRef } from 'react';
import './whatsapp.css'; // Make sure this file exists

export default function WhatsAppPage() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (el) {
      // trigger the fade-in animation
      el.classList.add('fade-in');
    }
  }, []);

  const goHomeWithReload = () => {
    window.location.href = '/';
  };

  const openWhatsapp = () => {
    const whatsappNumber = '971569004338'; // Replace with your number
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  };

  return (
    <section className="whatsapp-page">
      <div className="container">
        <div className="card" ref={wrapperRef}>
          <i className="fa fa-whatsapp whatsapp-icon"></i>

          <h1>Contact Us on WhatsApp</h1>

          <p>Need help? Send us a message and we will respond ASAP!</p>

          <div className="button-group">
            <button className="whatsapp-btn" onClick={openWhatsapp}>
              Chat on WhatsApp <i className="bi bi-whatsapp"></i>
            </button>

            <button className="home-btn" onClick={goHomeWithReload}>
              Back To Home <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}