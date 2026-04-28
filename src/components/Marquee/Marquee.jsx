import { MARQUEE_ITEMS } from '../../data/stones';
import './Marquee.css';

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]; // duplicate for seamless loop

  return (
    <div className="mq">
      <div className="mq-t">
        {items.map((item, i) => (
          <span className="mq-i" key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
