import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useScrollNav } from '../../hooks/useScrollNav';
import Logo from './Logo';
import './Navbar.css';

export default function Navbar() {
  const { currentPage, navigate, gotoSection } = useApp();
  const slim = useScrollNav();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page) => {
    navigate(page);
    setMobileOpen(false);
  };

  const handleSection = (id) => {
    gotoSection(id);
    setMobileOpen(false);
  };

  return (
    <nav id="nav" className={slim ? 'slim' : ''}>
      <a className="nav-logo" onClick={() => handleNav('home')} style={{ cursor: 'pointer' }}>
        <Logo />
      </a>

      <ul className={`nav-links${mobileOpen ? ' mobile-open' : ''}`} id="nl">
        <li><a data-p="home"        className={currentPage === 'home'        ? 'al' : ''} onClick={() => handleNav('home')}>Home</a></li>
        <li><a data-p="collections" className={currentPage === 'collections' ? 'al' : ''} onClick={() => handleNav('collections')}>Collections</a></li>
        <li><a data-p="about"       className={currentPage === 'about'       ? 'al' : ''} onClick={() => handleNav('about')}>About</a></li>
        <li><a onClick={() => handleSection('reviews-s')}>Reviews</a></li>
        <li><a onClick={() => handleSection('contact-s')}>Contact</a></li>
      </ul>

      <button className="nav-cta" onClick={() => handleSection('contact-s')}>Get Quote</button>

      <div className="ham" onClick={() => setMobileOpen(v => !v)}>
        <span /><span /><span />
      </div>
    </nav>
  );
}
