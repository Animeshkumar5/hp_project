import React from 'react';

const Hero = () => {
  return (
    <section style={{ padding: '80px 0', textAlign: 'center', background: 'linear-gradient(180deg, #fff 0%, #f0f9ff 100%)' }}>
      <div className="container">
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '20px', lineHeight: '1.2' }}>
          Complete Setup for Your <br />
          <span style={{ color: 'var(--primary)' }}>HP LaserJet & DeskJet</span>
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto 40px' }}>
          Download the latest drivers, connect to Wi-Fi, and troubleshoot issues instantly. 
          The smart way to manage your printing experience.
        </p>
        
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button className="btn-primary">Download Drivers</button>
          <button className="btn-primary" style={{ background: 'white', color: 'var(--primary)', border: '2px solid var(--primary)' }}>
            Ask an Expert
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;