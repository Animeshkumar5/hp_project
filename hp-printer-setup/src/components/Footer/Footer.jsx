import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--secondary)', color: '#fff', padding: '40px 0', marginTop: 'auto' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
        
        {/* Column 1 */}
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '15px', color: 'var(--primary)' }}>PrintSetup</h3>
          <p style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: '1.6' }}>
            Your one-stop solution for printer drivers, setup guides, and expert troubleshooting support.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h4 style={{ fontSize: '1.1rem', marginBottom: '15px' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Home</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Privacy Policy</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Terms of Service</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Refund Policy</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 style={{ fontSize: '1.1rem', marginBottom: '15px' }}>Contact</h4>
          <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '8px' }}>Email: support@printsetup.com</p>
          <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Phone: +1 (800) 123-4567</p>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #444', fontSize: '0.8rem', color: '#888' }}>
        &copy; {new Date().getFullYear()} PrintSetup. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;