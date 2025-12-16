import React from 'react';
import './PrinterGrid.css'; // Import the new modern styles

const printers = [
  { 
    id: 1, 
    name: "HP DeskJet 2700", 
    desc: "Compact wireless all-in-one printer for home use.",
    img: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=400" 
  },
  { 
    id: 2, 
    name: "HP LaserJet Pro", 
    desc: "High-speed monochrome laser printing for efficiency.",
    img: "https://images.unsplash.com/photo-1588620063102-6b6378b8f726?auto=format&fit=crop&q=80&w=400" 
  },
  { 
    id: 3, 
    name: "HP Envy 6000", 
    desc: "Perfect for photos and documents with auto-healing Wi-Fi.",
    img: "https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?auto=format&fit=crop&q=80&w=400" 
  },
  { 
    id: 4, 
    name: "HP OfficeJet 9015", 
    desc: "Smart printer with time-saving shortcuts and security.",
    img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400" 
  },
  { 
    id: 5, 
    name: "HP Smart Tank", 
    desc: "Cartridge-free printing with up to 3 years of ink included.",
    img: "https://images.unsplash.com/photo-1622675627616-5b721e2c65cc?auto=format&fit=crop&q=80&w=400" 
  },
  { 
    id: 6, 
    name: "HP DesignJet", 
    desc: "Large-format plotters for architects and designers.",
    img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=400" 
  }
];

const PrinterGrid = () => {
  return (
    <section className="printer-section">
      <div className="container">
        
        {/* Header Section */}
        <div className="section-header">
          <span className="section-subtitle">Supported Models</span>
          <h2 className="section-title">Find Drivers for Your Printer</h2>
          <p style={{ color: '#718096' }}>
            Select your model below to download the latest drivers and software packages instantly.
          </p>
        </div>
        
        {/* Grid Section */}
        <div className="printer-grid">
          {printers.map((printer) => (
            <div key={printer.id} className="printer-card">
              
              {/* Image Container */}
              <div className="printer-image-wrap">
                <img 
                  src={printer.img} 
                  alt={printer.name} 
                  className="printer-img" 
                />
              </div>

              {/* Content Container */}
              <div className="printer-content">
                <div className="printer-tag">
                  <div className="dot"></div> Drivers Available
                </div>
                <h3 className="printer-title">{printer.name}</h3>
                <p className="printer-desc">{printer.desc}</p>
                <button className="card-btn">Download Setup →</button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PrinterGrid;