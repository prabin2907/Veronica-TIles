import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', stone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    
    try {
      // Replace YOUR_FORMSPREE_ENDPOINT with your actual Formspree endpoint
      const response = await fetch('https://formspree.io/f/xwvadrov', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(form)
      });
      
      if (response.ok) {
        setSent(true);
        setForm({ name: '', phone: '', stone: '', message: '' });
        setTimeout(() => setSent(false), 4000);
      } else {
        setError(true);
        setTimeout(() => setError(false), 4000);
      }
    } catch (err) {
      setError(true);
      setTimeout(() => setError(false), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-s">
      <div className="ct-in">
        {/* Find Us */}
        <div className="rvl">
          <p className="ey">Find Us</p>
          <h2 className="st" style={{ marginBottom: '2.2rem' }}>Visit Our <em>Showroom</em></h2>
          <div className="ct-findus">
            <div className="ct-findus-map">
              <a
                href="https://maps.google.com/?q=Verona+Granites+Chennai"
                target="_blank"
                rel="noopener noreferrer"
                className="ct-findus-map-btn"
              >Open in Maps ↗</a>
              <div className="ct-findus-map-label">12 Stone Arcade, Anna Salai, Chennai 600002</div>
            </div>

            <div className="ct-ii">
              <div className="ct-ic">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
              </div>
              <div>
                <div className="ct-il">Address</div>
                <div className="ct-iv">12 Stone Arcade, Anna Salai<br/>Chennai, Tamil Nadu 600002</div>
              </div>
            </div>

            <div className="ct-ii">
              <div className="ct-ic">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 12 19.79 19.79 0 011.61 3.42a2 2 0 011.99-2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.89a16 16 0 006.2 6.2l.95-.95a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <div>
                <div className="ct-il">Phone</div>
                <div className="ct-iv">+91 98400 12345</div>
              </div>
            </div>

            <div className="ct-ii" style={{ marginBottom: 0 }}>
              <div className="ct-ic">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <div className="ct-il">Hours</div>
                <div className="ct-iv">Monday – Sunday · 9:00 AM – 8:00 PM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quote Form */}
        <div className="rvr">
          <p className="ey">Get a Quote</p>
          <h3 className="st" style={{ fontSize: '2rem', marginBottom: '1.8rem' }}>Tell Us Your <em>Vision</em></h3>

          {sent && <div className="form-success">✓ Enquiry sent! We'll be in touch shortly.</div>}
          {error && <div className="form-error">✗ Failed to send. Please try again or call us directly.</div>}

          <form onSubmit={handleSubmit}>
            <div className="fg">
              <label className="fl">Your Name</label>
              <input 
                name="name" 
                type="text" 
                className="fi" 
                placeholder="Full name" 
                value={form.name} 
                onChange={handleChange} 
                required 
                disabled={loading}
              />
            </div>
            <div className="fg">
              <label className="fl">Phone Number</label>
              <input 
                name="phone" 
                type="tel" 
                className="fi" 
                placeholder="+91 XXXXX XXXXX" 
                value={form.phone} 
                onChange={handleChange} 
                required 
                disabled={loading}
              />
            </div>
            <div className="fg">
              <label className="fl">Stone of Interest</label>
              <input 
                name="stone" 
                type="text" 
                className="fi" 
                placeholder="Marble, Granite, Tiles…" 
                value={form.stone} 
                onChange={handleChange} 
                disabled={loading}
              />
            </div>
            <div className="fg">
              <label className="fl">Message</label>
              <textarea 
                name="message" 
                className="ft" 
                placeholder="Tell us about your project…" 
                value={form.message} 
                onChange={handleChange}
                disabled={loading}
              />
            </div>
            <button type="submit" className="fsub" disabled={loading}>
              <span className="fsub-inner">
                {loading ? 'Sending...' : 'Send Enquiry →'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}