import { REVIEWS } from '../../data/stones';
import './Reviews.css';

export default function Reviews() {
  return (
    <section id="reviews-s">
      <div className="rv-in">
        <div className="rv">
          <p className="ey">What Clients Say</p>
          <h2 className="st">Voices of <em>Satisfaction</em></h2>
        </div>
        <div className="rv-grid">
          {REVIEWS.map((r, i) => (
            <div className="rcard rv" key={i}>
              <div className="rc-stars">{'★'.repeat(r.stars)}</div>
              <p className="rc-text">"{r.text}"</p>
              <div className="rc-name">{r.name}</div>
              <div className="rc-role">{r.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
