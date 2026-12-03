import {VIBE_PRO_ASSETS} from './constants';

const CARDS = [
  {
    id: 'modes',
    title: 'BOOST/ECO Modes',
    img: () => VIBE_PRO_ASSETS.precision1,
  },
  {
    id: 'power',
    title: 'Power Adaptive Up to 45W',
    img: () => VIBE_PRO_ASSETS.precision2,
  },
  {
    id: 'airflow',
    title: '3-level Airflow Control',
    img: () => VIBE_PRO_ASSETS.precision3,
  },
];

export function PrecisionSection() {
  return (
    <section className="product-vibe-pro-precision">
      <div className="product-vibe-pro-precision__inner">
        <h2 className="product-vibe-pro-precision__title to-top">
          More Precision, Fewer Compromises
        </h2>
        <p className="product-vibe-pro-precision__desc to-top">
          Delivering accurate flavor with exceptional clarity.
        </p>
        <div className="product-vibe-pro-precision__cards">
          {CARDS.map((card) => (
            <div
              key={card.id}
              className="product-vibe-pro-precision__card to-top"
              style={{backgroundImage: `url(${card.img()})`}}
            >
              <h3 className="product-vibe-pro-precision__card-title">
                {card.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
