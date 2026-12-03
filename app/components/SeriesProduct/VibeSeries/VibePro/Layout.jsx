import {useEffect, useRef} from 'react';
import {initScrollAppearAnimate} from '~/utils/scroll_appear_animate';
import {KvSectionV4, BriefSectionV4, EndProduct} from '~/components/ui-v4';
import {
  VIBE_PRO_ASSETS,
  VIBE_PRO_BRIEF,
  VIBE_PRO_END_SALES,
} from './constants';
import {SalesSection} from './SalesSection';
import {BatterySection} from './BatterySection';
import {DualMeshSection} from './DualMeshSection';
import {PrecisionSection} from './PrecisionSection';
import {PodSection} from './PodSection';
import {OperationSection} from './OperationSection';
import {ThemesSection} from './ThemesSection';
import {DetailsSection} from './DetailsSection';

export function VibeProLayout({children, onCheckSpecs}) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return initScrollAppearAnimate({root: rootRef.current});
  }, []);

  const kvData = {
    name: 'VIBE PRO',
    slogan: 'Super Vibe, Pro Life',
    pcBanner: VIBE_PRO_ASSETS.kvPc,
    mobBanner: VIBE_PRO_ASSETS.kvMob,
  };

  const briefData = {
    title: VIBE_PRO_BRIEF.title,
    desc: VIBE_PRO_BRIEF.desc,
    pcImageUrl: VIBE_PRO_ASSETS.briefPc,
    mobImageUrl: VIBE_PRO_ASSETS.briefMob,
    btnLink: VIBE_PRO_BRIEF.btnLink,
    btnText: VIBE_PRO_BRIEF.btnText,
  };

  const endData = {
    title: 'VIBE PRO',
    imgUrl: VIBE_PRO_ASSETS.endDevice,
    salesList: VIBE_PRO_END_SALES,
    /* 上面 4 个，下面 2 个 */
    salesBreakAfter: 4,
  };

  return (
    <div className="product-vibe-pro" ref={rootRef}>
      <KvSectionV4 className="product-vibe-pro-kv" data={kvData} />
      <BriefSectionV4 className="product-vibe-pro-brief" data={briefData} />
      <SalesSection />
      <BatterySection />
      <DualMeshSection />
      <PrecisionSection />
      <PodSection />
      <OperationSection />
      <ThemesSection />
      <DetailsSection />
      <EndProduct
        className="product-vibe-pro-end-product"
        data={endData}
        onCheckSpecs={onCheckSpecs}
      />
      {children}
    </div>
  );
}
