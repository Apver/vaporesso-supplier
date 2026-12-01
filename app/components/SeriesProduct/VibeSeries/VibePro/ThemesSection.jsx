import {VIBE_PRO_ASSETS} from './constants';

const THEMES = [
  () => VIBE_PRO_ASSETS.theme1,
  () => VIBE_PRO_ASSETS.theme2,
  () => VIBE_PRO_ASSETS.theme3,
  () => VIBE_PRO_ASSETS.theme4,
];

export function ThemesSection() {
  return (
    <section className="product-vibe-pro-themes">
      <div className="product-vibe-pro-themes__inner">
        <h2 className="product-vibe-pro-themes__title to-top">
          Diverse Themes, Effortless Reading
        </h2>
        <p className="product-vibe-pro-themes__desc to-top">
          The 0.6&quot; TFT display paired with a minimalist UI ensures instant
          clarity and a more intuitive vaping experience.
        </p>
        <div className="product-vibe-pro-themes__media">
          <img
            className="product-vibe-pro-themes__device to-top"
            src={VIBE_PRO_ASSETS.themesDevice}
            alt=""
          />
          <div className="product-vibe-pro-themes__list">
            {THEMES.map((src, i) => (
              <img
                key={i}
                className="product-vibe-pro-themes__thumb to-top"
                src={src()}
                alt=""
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
