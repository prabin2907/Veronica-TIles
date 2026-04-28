import './About.css';

export default function About() {
  return (
    <section id="about-s">
      <div className="ab-in">
        <div className="ab-vis rvl">
          <div className="acard ac1" />
          <div className="acard ac2" />
          <div className="acard ac3" />
        </div>
        <div className="ab-txt rvr">
          <p className="ey">Our Story</p>
          <h2 className="st" style={{ marginBottom: '1.6rem' }}>
            Where Stone Meets <em>Artistry</em>
          </h2>
          <p>Located in the heart of Chennai, Tamil Nadu, Verona Granites has earned the trust of homeowners, architects and builders across the region through an unwavering commitment to quality and value.</p>
          <p>Our showroom houses over 500 varieties — from lustrous Italian Marble to dramatic Black Galaxy Granite. Every slab hand-selected, every customer served with genuine care.</p>
          <div className="ab-stats">
            <div><div className="asn">500+</div><div className="asl">Varieties</div></div>
            <div><div className="asn">4.9★</div><div className="asl">Rating</div></div>
            <div><div className="asn">100%</div><div className="asl">Quality</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
