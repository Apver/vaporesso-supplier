import {VIBE_PRO_ASSETS} from './constants';

const CARDS = [
  {
    id: 'modes',
    title: 'BOOST/ECO Modes',
    videoPc: () => VIBE_PRO_ASSETS.precision1Pc,
    videoMob: () => VIBE_PRO_ASSETS.precision1Mob,
  },
  {
    id: 'power',
    title: 'Power Adaptive Up to 45W',
    videoPc: () => VIBE_PRO_ASSETS.precision2Pc,
    videoMob: () => VIBE_PRO_ASSETS.precision2Mob,
  },
  {
    id: 'airflow',
    title: '3-level Airflow Control',
    videoPc: () => VIBE_PRO_ASSETS.precision3Pc,
    videoMob: () => VIBE_PRO_ASSETS.precision3Mob,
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
            >
              <video
                className="product-vibe-pro-precision__video s-hide"
                src={card.videoPc()}
                autoPlay
                muted
                loop
                playsInline
              />
              <video
                className="product-vibe-pro-precision__video x-hide"
                src={card.videoMob()}
                autoPlay
                muted
                loop
                playsInline
              />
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
