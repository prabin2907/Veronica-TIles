import { useApp } from '../../context/AppContext';
import { FEATURED_STONES } from '../../data/stones';
import './Collections.css';

export default function Collections() {
  const { navigate, openModal } = useApp();

  return (
    <section id="coll-s">
      <div className="coll-hd rv">
        <p className="ey">Our Collections</p>
        <h2 className="st">Natural Stone <em>Gallery</em></h2>
      </div>

      <div className="cg">
        {FEATURED_STONES.map((stone, i) => (
          <div
            key={stone.name}
            className="ci"
            onClick={() => openModal(stone)}
          >
            <div className={`ci-bg ${stone.sw}`} />
            <div className="ci-ht">+</div>
            <div className="ci-lb">
              <div className="ci-nm">{stone.name}</div>
              <div className="ci-tp">{stone.type}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="coll-more rv">
        <button className="btn-o" onClick={() => navigate('collections')}>
          View All 16+ Collections →
        </button>
      </div>
    </section>
  );
}
