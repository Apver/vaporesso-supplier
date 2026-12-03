import {VIBE_PRO_ASSETS} from './constants';

const TILES = [
  {
    id: 'capacity',
    className: 'product-vibe-pro-sales-item--capacity',
    title: (
      <>
        4.5ML CAPACITY,
        <br />
        2400MAH BATTERY
      </>
    ),
    imgPc: () => VIBE_PRO_ASSETS.salesCapacity,
    imgMob: () => VIBE_PRO_ASSETS.salesCapacityMob,
  },
  {
    id: 'dual',
    className: 'product-vibe-pro-sales-item--dual',
    title: 'DUAL MESH',
    desc: '2X Flavor, 2X Lifespan',
    imgPc: () => VIBE_PRO_ASSETS.salesDual,
    imgMob: () => VIBE_PRO_ASSETS.salesDualMob,
  },
  {
    id: 'adaptive',
    className: 'product-vibe-pro-sales-item--adaptive',
    title: 'ADAPTIVE POWER',
    desc: 'Up to 45W',
    icon: () => VIBE_PRO_ASSETS.salesAdaptiveIcon,
    imgPc: () => VIBE_PRO_ASSETS.salesAdaptive,
    imgMob: () => VIBE_PRO_ASSETS.salesAdaptiveMob,
  },
  {
    id: 'boost',
    className: 'product-vibe-pro-sales-item--boost',
    title: (
      <>
        BOOST/ECO
        <br />
        MODES
      </>
    ),
    icon: () => VIBE_PRO_ASSETS.salesBoostIcon,
    imgPc: () => VIBE_PRO_ASSETS.salesBoost,
    imgMob: () => VIBE_PRO_ASSETS.salesBoostMob,
  },
  {
    id: 'pod',
    className: 'product-vibe-pro-sales-item--pod',
    title: 'NEW 0.6Ω POD',
    desc: 'Exclusive to VIBE PRO',
    imgPc: () => VIBE_PRO_ASSETS.salesPod,
    imgMob: () => VIBE_PRO_ASSETS.salesPodMob,
  },
  {
    id: 'compat',
    className: 'product-vibe-pro-sales-item--compat',
    title: (
      <>
        VIBE SERIES PODS
        <br />
        COMPATIBLE
      </>
    ),
    imgPc: () => VIBE_PRO_ASSETS.salesCompat,
    imgMob: () => VIBE_PRO_ASSETS.salesCompatMob,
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
            <div className="product-vibe-pro-sales-item__cnt">
              {tile.icon ? (
                <img
                  className="product-vibe-pro-sales-item__icon"
                  src={tile.icon()}
                  alt=""
                />
              ) : null}
              <h3 className="product-vibe-pro-sales-item__title">
                {tile.title}
              </h3>
              {tile.desc ? (
                <p className="product-vibe-pro-sales-item__desc">{tile.desc}</p>
              ) : null}
            </div>
            <picture className="product-vibe-pro-sales-item__pic">
              <source media="(max-width: 1023px)" srcSet={tile.imgMob()} />
              <source media="(min-width: 1024px)" srcSet={tile.imgPc()} />
              <img
                className="product-vibe-pro-sales-item__img"
                src={tile.imgPc()}
                alt=""
              />
            </picture>
          </div>
        ))}
      </div>
    </section>
  );
}
