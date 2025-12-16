import React from 'react';
import './ContactModal.css';

const ContactModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <h2 className="modal-title">Contact Support</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        {/* Form Body */}
        <form>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="John Doe" />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="john@example.com" />
          </div>

          <div className="form-group">
            <label className="form-label">Issue Type</label>
            <select className="form-input">
              <option>Driver Installation</option>
              <option>Wi-Fi Connection</option>
              <option>Printing Error</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-textarea" placeholder="Describe your issue..."></textarea>
          </div>

          <button type="submit" className="submit-btn">Send Message</button>
        </form>

      </div>
    </div>
  );
};

export default ContactModal;