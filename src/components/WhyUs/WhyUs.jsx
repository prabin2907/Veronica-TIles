import { WHY_CARDS } from '../../data/stones';
import './WhyUs.css';

export default function WhyUs() {
  return (
    <section id="why-s">
      <div className="why-in">
        <div className="why-hd rv">
          <p className="ey">Why Choose Us</p>
          <h2 className="st">The Verona <em>Promise</em></h2>
        </div>
        <div className="why-grid">
          {WHY_CARDS.map(card => (
            <div className="wc rv" key={card.id}>
              <svg className="wi" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5"
                dangerouslySetInnerHTML={{ __html: card.icon }} />
              <div className="wt">{card.title}</div>
              <p className="wd">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
