import {VIBE_PRO_ASSETS} from './constants';

const PODS = [
  {
    id: '06',
    ohm: '0.6Ω',
    badge: 'NEW',
    note: 'exclusively compatible with VIBE PRO',
    img: () => VIBE_PRO_ASSETS.pod06,
    eco: '25W, 0.6Ω',
    boost: '45W, 0.3Ω',
  },
  {
    id: '08',
    ohm: '0.8Ω',
    img: () => VIBE_PRO_ASSETS.pod08,
    eco: '18W, 0.8Ω',
    boost: '30W, 0.4Ω',
  },
  {
    id: '10',
    ohm: '1.0Ω',
    img: () => VIBE_PRO_ASSETS.pod10,
    eco: '15W, 1.0Ω',
    boost: '22W, 0.5Ω',
  },
];

export function PodSection() {
  return (
    <section className="product-vibe-pro-pods">
      <div className="product-vibe-pro-pods__inner">
        <h2 className="product-vibe-pro-pods__title to-top">
          One Pod, Two Experiences
        </h2>
        <p className="product-vibe-pro-pods__desc to-top">
          VIBE series has an incredible design, one pod delivers two distinct
          experiences.
        </p>
        <div className="product-vibe-pro-pods__cards">
          {PODS.map((pod) => (
            <div key={pod.id} className="product-vibe-pro-pods__card to-top">
              <div className="product-vibe-pro-pods__card-media">
                {pod.badge ? (
                  <span className="product-vibe-pro-pods__badge">
                    {pod.badge}
                  </span>
                ) : null}
                <img src={pod.img()} alt="" />
                <p className="product-vibe-pro-pods__ohm">{pod.ohm}</p>
                {pod.note ? (
                  <p className="product-vibe-pro-pods__note">{pod.note}</p>
                ) : null}
              </div>
              <div className="product-vibe-pro-pods__modes">
                <div className="product-vibe-pro-pods__modes-eco">
                  <span>ECO MODE:</span>
                  <strong>{pod.eco}</strong>
                </div>
                <div className="product-vibe-pro-pods__modes-boost">
                  <span>BOOST MODE:</span>
                  <strong>{pod.boost}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="product-vibe-pro-pods__footnote to-top">
          *Pod resistance varies by market
        </p>
      </div>
    </section>
  );
}
