import {VIBE_PRO_ASSETS} from './constants';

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
          Providing better vapor and fuller sweetness with a long-lasting pod.
        </p>
        <div className="product-vibe-pro-dual__cards">
          <div className="product-vibe-pro-dual__card to-top">
            <img src={VIBE_PRO_ASSETS.dualEco} alt="ECO MODE — 2X Lifespan" />
          </div>
          <div className="product-vibe-pro-dual__card to-top">
            <img
              src={VIBE_PRO_ASSETS.dualBoost}
              alt="BOOST MODE — 2X Flavor"
            />
          </div>
        </div>
        <p className="product-vibe-pro-dual__note to-top">
          *The data is based on testing results from VAPORESSO LAB
        </p>
      </div>
    </section>
  );
}
