import { useApp } from '../../context/AppContext';
import './Footer.css';

export default function Footer() {
  const { navigate, gotoSection } = useApp();

  return (
    <footer>
      <div className="ft-grid">
        <div>
          <div className="ft-bn">Verona <b>Granites</b></div>
          <p className="ft-tl">Premium natural stone for homes, offices and commercial spaces. Sourced globally, delivered locally with care and expertise since 2005.</p>
          <div className="ft-soc">
            <div className="ft-si">f</div>
            <div className="ft-si">in</div>
            <div className="ft-si">ig</div>
          </div>
        </div>

        <div>
          <div className="ft-ct">Navigate</div>
          <ul className="ft-ul">
            <li><a onClick={() => navigate('home')}>Home</a></li>
            <li><a onClick={() => navigate('collections')}>Collections</a></li>
            <li><a onClick={() => navigate('about')}>About Us</a></li>
            <li><a onClick={() => gotoSection('reviews-s')}>Reviews</a></li>
            <li><a onClick={() => gotoSection('contact-s')}>Contact</a></li>
          </ul>
        </div>

        <div>
          <div className="ft-ct">Collections</div>
          <ul className="ft-ul">
            <li><a onClick={() => navigate('collections')}>Italian Marble</a></li>
            <li><a onClick={() => navigate('collections')}>Black Galaxy</a></li>
            <li><a onClick={() => navigate('collections')}>Rajasthan White</a></li>
            <li><a onClick={() => navigate('collections')}>Kota Stone</a></li>
            <li><a onClick={() => navigate('collections')}>All Stones →</a></li>
          </ul>
        </div>

        <div>
          <div className="ft-ct">Contact</div>
          <ul className="ft-ul" style={{ fontSize: '0.9rem' }}>
            <li style={{ color: 'var(--stone-muted)', fontWeight: 300, marginBottom: '0.6rem' }}>12 Stone Arcade, Anna Salai<br />Chennai, TN 600002</li>
            <li style={{ color: 'var(--stone-muted)', fontWeight: 300, marginBottom: '0.6rem' }}>+91 98400 12345</li>
            <li style={{ color: 'var(--stone-muted)', fontWeight: 300 }}>Mon–Sun · 9:00 AM – 8:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="ft-bot">
        <div className="ft-cp">© {new Date().getFullYear()} Verona Granites. All rights reserved.</div>
        <div className="ft-cp">Crafted with care · Chennai, India</div>
      </div>
    </footer>
  );
}
