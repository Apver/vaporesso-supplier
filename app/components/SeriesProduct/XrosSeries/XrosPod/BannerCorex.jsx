import {useMemo} from 'react';
import {useXrosPodScrollProgress} from './useXrosPodScrollProgress';

const BANNER_COREX_MEDIA = {
  bgImage:
    'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros_4-pc-04-2_f460649a-b714-4310-a0f4-7032f08524f3.jpg?v=1780566962',
  bgMbUrl:
    'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-mob-04-2.jpg?v=1780626295',
};

const COREX_LOGO =
  'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-corex-2.svg?v=1780559024';
const RATE_IMAGE =
  'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-rate.png?v=1780559024';
/** BannerCorex 滚动显隐（阈值略早于原站 0.2 / 0.5，图片更早出现） */
function getBannerCorexState(progress, isDesktop) {
  if (!isDesktop) {
    return {
      p3Opacity: 0,
      p4Opacity: 1,
      showOverlay: true,
    };
  }

  let p3Opacity = 0;
  let p4Opacity = 0;

  if (progress > 0.05) {
    p3Opacity = 1;
  }
  if (progress > 0.38) {
    p4Opacity = 1;
    p3Opacity = 0;
  }

  return {
    p3Opacity,
    p4Opacity,
    showOverlay: progress > 0.38,
  };
}

export function BannerCorex() {
  const {sectionRef, progress, isDesktop} = useXrosPodScrollProgress(true);
  const {p3Opacity, p4Opacity, showOverlay} = useMemo(
    () => getBannerCorexState(progress, isDesktop),
    [progress, isDesktop],
  );

  const overlayStyle = isDesktop
    ? {display: showOverlay ? 'block' : 'none', visibility: 'visible'}
    : undefined;

  return (
    <div ref={sectionRef} className="banner banner-corex xros-pod_banner-corex">
      <div className="sticky">
        <img
          src={BANNER_COREX_MEDIA.bgMbUrl}
          alt=""
          className="xros-pod_banner-corex_mob-bg"
          aria-hidden
        />
        <div className="bg s-hide">
          <img
            src={BANNER_COREX_MEDIA.bgImage}
            alt=""
            className="p3"
            style={{opacity: p3Opacity}}
          />
          <img
            src={BANNER_COREX_MEDIA.bgImage}
            alt=""
            className="p4"
            style={{opacity: p4Opacity}}
          />
        </div>
        <div className="banner-cnt" style={overlayStyle}>
          <img src={COREX_LOGO} alt="" className="pic1" />
          <h3 className="f-56 f-bold linear-blue">
            Explosive Flavor, <br />Exceeded Endurance
          </h3>
          <img src={RATE_IMAGE} alt="" className="pic2" />
        </div>
        <p className="f-20 c1" style={overlayStyle}>
          The 0.4Ω pod features COREX 2.0. The COREX 2.0 builds on the first
          generation with refined adjustments to the morph mesh grid size for
          optimal temperature matching, enabling faster heating and an explosive
          taste. Meanwhile, upgraded cotton efficiently supplies e-liquid,
          prevents burnt taste, and extends the lifespan.
        </p>
      </div>
    </div>
  );
}
