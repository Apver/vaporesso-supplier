import {VIBE_PRO_ASSETS} from './constants';

const CARDS = [
  {
    id: 'fill',
    title: 'Top-fill & Transparent Pod',
    desc: 'Know when to refill',
    img: () => VIBE_PRO_ASSETS.detail1,
  },
  {
    id: 'leak',
    title: 'Leak-Resistant Design',
    desc: 'Worry-free vaping',
    img: () => VIBE_PRO_ASSETS.detail2,
  },
  {
    id: 'design',
    title: 'Refined Design',
    desc: 'Aluminum body, premium feel',
    img: () => VIBE_PRO_ASSETS.detail3,
  },
];

export function DetailsSection() {
  return (
    <section className="product-vibe-pro-details">
      <div className="product-vibe-pro-details__inner">
        <h2 className="product-vibe-pro-details__title to-top">
          Pro in Every Detail
        </h2>
        <div className="product-vibe-pro-details__cards">
          {CARDS.map((card) => (
            <div
              key={card.id}
              className="product-vibe-pro-details__card to-top"
              style={{backgroundImage: `url(${card.img()})`}}
            >
              <h3 className="product-vibe-pro-details__card-title">
                {card.title}
              </h3>
              <p className="product-vibe-pro-details__card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
