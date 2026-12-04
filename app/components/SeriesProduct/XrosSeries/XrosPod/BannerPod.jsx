import {useMemo} from 'react';
import {useXrosPodScrollProgress} from './useXrosPodScrollProgress';

const POD_IMAGE =
  'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.4-pic.png';

/** 与原站 bannerPod(scrollTop) 逻辑一致 */
function getBannerPodState(progress, isDesktop) {
  if (!isDesktop) {
    return {p1Opacity: 1, p2Opacity: 1, showText: true};
  }

  let o1 = progress * 3;
  let o2 = -0.2;
  if (o1 > 1) {
    o2 = -0.2 + progress * 2;
  }

  return {
    p1Opacity: Math.max(0, o1),
    p2Opacity: Math.max(0, o2),
    showText: o2 > 0.8,
  };
}

export function BannerPod() {
  const {sectionRef, progress, isDesktop} = useXrosPodScrollProgress(true);
  const {p1Opacity, showText} = useMemo(
    () => getBannerPodState(progress, isDesktop),
    [progress, isDesktop],
  );

  const textStyle = isDesktop
    ? {display: showText ? 'block' : 'none', visibility: 'visible'}
    : undefined;

  return (
    <div ref={sectionRef} className="banner banner-pod xros-pod_banner-pod">
      <div className="sticky">
        <h3
          className="f-120 linear-blue xros-pod_banner-pod_title"
          style={textStyle}
        >
          NEW<br className="s-hide" />
          0.4Ω<br className="s-hide" />
          MESH POD
        </h3>
        <p className="xros-pod_banner-pod_desc" style={textStyle}>
          The 0.4Ω pod features COREX 2.0. The COREX 2.0 builds on the first
          generation with refined adjustments to the morph mesh grid size for
          optimal temperature matching, enabling faster heating and an explosive
          taste. Meanwhile, upgraded cotton efficiently supplies e-liquid,
          prevents burnt taste, and extends the lifespan.
        </p>
        <img
          src={POD_IMAGE}
          alt=""
          className="p1"
          style={{opacity: p1Opacity}}
        />
      </div>
    </div>
  );
}
