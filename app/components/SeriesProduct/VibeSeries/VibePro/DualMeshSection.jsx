import {VIBE_PRO_ASSETS} from './constants';

const CARDS = [
  {
    id: 'eco',
    mode: 'ECO MODE',
    highlight: '2X',
    sub: 'Lifespan',
    imgPc: () => VIBE_PRO_ASSETS.dualEco,
    imgMob: () => VIBE_PRO_ASSETS.dualEcoMob,
    alt: 'ECO MODE — 2X Lifespan',
  },
  {
    id: 'boost',
    mode: 'BOOST MODE',
    highlight: '2X',
    sub: 'Flavor',
    imgPc: () => VIBE_PRO_ASSETS.dualBoost,
    imgMob: () => VIBE_PRO_ASSETS.dualBoostMob,
    alt: 'BOOST MODE — 2X Flavor',
  },
];

export function DualMeshSection() {
  return (
    <section className="product-vibe-pro-dual">
      <div className="product-vibe-pro-dual__inner">
        <img
          className="product-vibe-pro-dual__logo to-top"
          src={VIBE_PRO_ASSETS.dualLogo}
          alt="DUAL MESH"
        />
        <h2 className="product-vibe-pro-dual__title to-top">
          More Flavor, Fewer Replacements
        </h2>
        <p className="product-vibe-pro-dual__desc to-top">
          Providing denser vapor and well-balanced taste with a long-lasting pod.
        </p>
        <div className="product-vibe-pro-dual__cards">
          {CARDS.map((card) => (
            <div
              key={card.id}
              className="product-vibe-pro-dual__card to-top"
            >
              <picture>
                <source
                  media="(max-width: 1023px)"
                  srcSet={card.imgMob()}
                />
                <source
                  media="(min-width: 1024px)"
                  srcSet={card.imgPc()}
                />
                <img src={card.imgPc()} alt={card.alt} />
              </picture>
              <span className="product-vibe-pro-dual__card-mode">
                {card.mode}
              </span>
              <div className="product-vibe-pro-dual__card-stat">
                <strong>{card.highlight}</strong>
                <span>{card.sub}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="product-vibe-pro-dual__note to-top">
          *The data is tested by VAPORESSO LAB.
        </p>
      </div>
    </section>
  );
}
