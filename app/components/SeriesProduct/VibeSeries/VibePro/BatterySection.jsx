import {VIBE_PRO_ASSETS} from './constants';

export function BatterySection() {
  return (
    <section
      className="product-vibe-pro-battery"
      style={{
        '--battery-bg-pc': `url(${VIBE_PRO_ASSETS.batteryVisual})`,
        '--battery-bg-mob': `url(${VIBE_PRO_ASSETS.batteryVisualMob})`,
      }}
    >
      <div className="product-vibe-pro-battery__inner">
        <h2 className="product-vibe-pro-battery__title to-top">
          More Vape, Fewer Interruptions
        </h2>
        <p className="product-vibe-pro-battery__desc to-top">
          4.5ml for all-day Flavor, 2400mAh for all-week Power
        </p>
        <p className="product-vibe-pro-battery__note to-top">
          *The data is based on testing results from VAPORESSO LAB
        </p>
      </div>
    </section>
  );
}
