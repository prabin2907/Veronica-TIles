import { ABOUT_VALUES } from '../../data/stones';
import Contact from '../../components/Contact/Contact';
import Footer from '../../components/Footer/Footer';
import { useReveal } from '../../hooks/useReveal';
import './AboutPage.css';

export default function AboutPage() {
  useReveal('about');

  return (
    <>
      <div className="pg-hero">
        <div className="pg-hi">
          <p className="ey">Our Story</p>
          <h1 className="st">About <em>Verona</em></h1>
          <p className="sub">Two decades of passion for natural stone, built on a foundation of quality, trust and genuine expertise.</p>
        </div>
      </div>

      <div className="ab-pg">
        <div className="ab-pg-grid">
          <div className="ab-pg-txt rvl">
            <p className="ey">Our Heritage</p>
            <h2 className="st" style={{ marginBottom: '1.6rem' }}>Where Stone Meets <em>Artistry</em></h2>
            <p>Founded in 2005, Verona Granites began as a small showroom with a big vision: to bring the finest natural stones from around the world to homes and businesses across Tamil Nadu.</p>
            <p>Today, we are one of the region's most trusted stone retailers, with a curated collection of over 500 varieties spanning Italian marble, South Indian granite, Rajasthan stone and beyond.</p>
            <p>Every piece we stock has been hand-selected by our team for its quality, character and enduring beauty. We believe that the stone beneath your feet or on your walls should be something you're proud of for generations.</p>
          </div>

          <div className="ab-vis rvr" style={{ height: '500px' }}>
            <div className="acard ac1" /> 
            <div className="acard ac2" />
            <div className="acard ac3" />
          </div>
        </div>

        <div className="divline"><span>Our Values</span></div>

        <div className="val-cards rv">
          {ABOUT_VALUES.map((v, i) => (
            <div className="val-card" key={i}>
              <div className="val-ct">{v.title}</div>
              <div className="val-cd">{v.desc}</div>
            </div>
          ))}
        </div>

        <div className="divline" style={{ marginTop: '4rem' }}><span>Our Promise</span></div>

        <div className="ab-pg-txt rv" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
          <p>Whether you are renovating a single bathroom or fitting out an entire commercial complex, Verona Granites treats every project with the same level of care and dedication. We invite you to visit our showroom and experience the difference that genuine expertise makes.</p>
        </div>
      </div>

      <Contact />
      <Footer />
    </>
  );
}
