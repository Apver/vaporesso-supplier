import {VIBE_PRO_ASSETS} from './constants';

const TILES = [
  {
    id: 'capacity',
    className: 'product-vibe-pro-sales-item--capacity',
    title: '4.5ml Capacity, 2400mAh Battery',
    img: () => VIBE_PRO_ASSETS.salesCapacity,
  },
  {
    id: 'dual',
    className: 'product-vibe-pro-sales-item--dual',
    title: 'DUAL MESH',
    desc: '2X Flavor, 2X Lifespan',
    img: () => VIBE_PRO_ASSETS.salesDual,
  },
  {
    id: 'adaptive',
    className: 'product-vibe-pro-sales-item--adaptive',
    title: 'Adaptive Power',
    desc: 'Up to 45W',
    img: () => VIBE_PRO_ASSETS.salesAdaptive,
  },
  {
    id: 'boost',
    className: 'product-vibe-pro-sales-item--boost',
    title: 'BOOST/ECO Modes',
    img: () => VIBE_PRO_ASSETS.salesBoost,
  },
  {
    id: 'pod',
    className: 'product-vibe-pro-sales-item--pod',
    title: 'New 0.6Ω Pod',
    desc: 'exclusive to vibe pro',
    img: () => VIBE_PRO_ASSETS.salesPod,
  },
  {
    id: 'compat',
    className: 'product-vibe-pro-sales-item--compat',
    title: 'VIBE Series Pods Compatible',
    img: () => VIBE_PRO_ASSETS.salesCompat,
  },
];

export function SalesSection() {
  return (
    <section className="product-vibe-pro-sales">
      <div className="product-vibe-pro-sales-inner">
        {TILES.map((tile) => (
          <div
            key={tile.id}
            className={`product-vibe-pro-sales-item ${tile.className} to-top`}
          >
            <h3 className="sr-only">{tile.title}</h3>
            {tile.desc ? <p className="sr-only">{tile.desc}</p> : null}
            <img
              className="product-vibe-pro-sales-item__img"
              src={tile.img()}
              alt=""
            />
          </div>
        ))}
      </div>
    </section>
  );
}
