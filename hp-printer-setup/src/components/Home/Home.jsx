import React from 'react';
import Hero from '../Hero/Hero';
import PrinterGrid from './PrinterGrid';
import Header from '../Header/Header';
import Footer from '../Footer/Footer'; // Assuming you create a simple footer
import Disclaimer from '../Disclaimer/Disclaimer';

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <PrinterGrid />
      
      {/* You can add your About, ExpertHelpSection here similarly */}
      
      <section style={{ padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Need Expert Help?</h2>
          <p>Our technicians are ready to assist you with wireless connection issues.</p>
          <br />
          <button className="btn-primary">Connect with Expert</button>
        </div>
      </section>

      <Footer />
      <Disclaimer />
    </>
  );
};

export default Home;