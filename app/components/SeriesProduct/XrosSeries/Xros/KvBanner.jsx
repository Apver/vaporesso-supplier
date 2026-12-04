import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useState,
} from 'react';

const PRODUCT_ANIMATE_CLASSES = new Set([
  'ui-v1_banner_product-animate',
  'ui-v1_banner_product-animate-mob',
  'ui-v1_banner_product-animate-mob-2',
]);

const KV_PRODUCT_ANIMATE_KEY = 'ui-v1_kv_product_animate_played';
const KV_BANNER_DESKTOP_MQ = '(min-width: 1024px)';

function useKvBannerFixedClass(fixedMode) {
  const [fixedClass, setFixedClass] = useState('');

  useEffect(() => {
    if (fixedMode === 'always') {
      setFixedClass('ui-v1_fixed');
      return undefined;
    }
    if (fixedMode === 'never') {
      setFixedClass('');
      return undefined;
    }

    const mq = window.matchMedia(KV_BANNER_DESKTOP_MQ);
    const sync = () => {
      setFixedClass(mq.matches ? 'ui-v1_banner_desktop-fixed' : '');
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [fixedMode]);

  return fixedClass;
}

function computeBannerMaskOpacity() {
  if (typeof window === 'undefined') return 0;
  const y = window.scrollY || document.documentElement.scrollTop;
  const range = Math.max(window.innerHeight * 0.35, 200);
  return Math.min(1, Math.max(0, y / range));
}

function splitProductAnimateClassName(className = '') {
  const tokens = className.split(/\s+/).filter(Boolean);
  const animate = tokens.filter((t) => PRODUCT_ANIMATE_CLASSES.has(t));
  const rest = tokens.filter((t) => !PRODUCT_ANIMATE_CLASSES.has(t));
  return {rest, animate};
}

function hasPlayedProductAnimate() {
  try {
    return sessionStorage.getItem(KV_PRODUCT_ANIMATE_KEY) === '1';
  } catch {
    return false;
  }
}

function markProductAnimatePlayed() {
  try {
    sessionStorage.setItem(KV_PRODUCT_ANIMATE_KEY, '1');
  } catch {
    // ignore
  }
}

/** 仅本次会话首次进入网站时播放（刷新、同会话内再次访问不播） */
function shouldPlayProductAnimate() {
  return !hasPlayedProductAnimate();
}

function renderBannerChildren(children, animateEnabled) {
  return Children.map(children, (child) => {
    if (!isValidElement(child)) return child;

    const {rest, animate} = splitProductAnimateClassName(
      child.props.className || '',
    );
    if (!animate.length) return child;

    const className = animateEnabled
      ? [...rest, ...animate].join(' ')
      : rest.join(' ');

    return cloneElement(child, {
      className: className || undefined,
    });
  });
}

export function KvBanner({
  data,
  handleExhibitClick,
  className,
  children,
  noMaskAnimate,
  fixedMode = 'always',
}) {
  const [maskOpacity, setMaskOpacity] = useState(0);
  const [productAnimate, setProductAnimate] = useState(false);

  useEffect(() => {
    if (noMaskAnimate) return;
    const update = () => setMaskOpacity(computeBannerMaskOpacity());
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update, {passive: true});
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!shouldPlayProductAnimate()) return;

    markProductAnimatePlayed();
    setProductAnimate(true);
  }, []);

  const openStorePage = () => {
    window.open(buyHref, '_blank');
  };

  const {name, slogan, mobBanner, pcBanner, buyLabel, buyHref, badgeUrl} = data;
  const mobileBanner = mobBanner || pcBanner;
  const fixedClass = useKvBannerFixedClass(fixedMode);
  return (
    <div
      className={`ui-v1_banner${fixedClass ? ` ${fixedClass}` : ''} ${className || ''}`.trim()}
    >
      <picture>
        {pcBanner ? (
          <source media="(min-width: 1024px)" srcSet={pcBanner} />
        ) : null}
        <img src={mobileBanner} alt={name} className="ui-v1_banner_image" />
      </picture>
      <div className="ui-v1_banner_content ui-v1_banner_content_top">
        <h1 className="ui-v1_banner_content_title">{name}</h1>
        {badgeUrl ? (
          <img className="ui-v1_banner_content_badge" src={badgeUrl} alt="" />
        ) : null}
        <span className="ui-v1_banner_content_slogan">{slogan}</span>
        <div className="ui-v1_banner_content_buttons">
          <button
            className="ui-v1_banner_content_buttons_vbtn ui-v1_banner_content_buttons_exhibit-btn"
            onClick={() => handleExhibitClick()}
            target="_blank"
            rel="noopener noreferrer"
          >
            3D EXHIBIT
          </button>
          <button
            className="ui-v1_banner_content_buttons_vbtn"
            onClick={() => openStorePage()}
          >
            {buyLabel}
          </button>
        </div>
      </div>
      {renderBannerChildren(children, productAnimate)}
      <div
        className="ui-v1_banner_mask"
        style={{opacity: maskOpacity}}
        aria-hidden
      />
    </div>
  );
}
