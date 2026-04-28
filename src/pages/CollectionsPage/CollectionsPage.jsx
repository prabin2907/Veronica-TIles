import { useApp } from '../../context/AppContext';
import { STONES } from '../../data/stones';
import Footer from '../../components/Footer/Footer';
import { useReveal } from '../../hooks/useReveal';
import './CollectionsPage.css';

export default function CollectionsPage() {
  const { openModal } = useApp();
  useReveal('collections');

  return (
    <>
      <div className="pg-hero">
        <div className="pg-hi">
          <p className="ey">Our Collections</p>
          <h1 className="st">Natural Stone <em>Library</em></h1>
          <p className="sub">Explore our curated collection of 16+ premium natural stones from quarries around the world. Click any stone to learn more.</p>
        </div>
      </div>

      <div className="stones-pg">
        <div className="sg">
          {STONES.map((stone) => (
            <div
              key={stone.name}
              className="sc-big"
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
      </div>

      <Footer />
    </>
  );
}
