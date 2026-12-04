import {useMemo, useState} from 'react';
import {getLocalizedDataset} from '~/lib/localization';
import {BannerBelow} from './BannerBelow';
import {BannerCorex} from './BannerCorex';
import {BannerPod} from './BannerPod';
import {ProductOverview} from './ProductOverview';
import {
  KvBanner,
  BannerExhibit,
  BgBlockTextV1,
  Specifications,
  ExplodedView,
  InTheBox,
} from '~/components/SeriesProduct/XrosSeries/Xros';
export function XrosPodLayout({children, sheets, locale}) {
  const [isShowExhibit, setIsShowExhibit] = useState(false);
  const localizedKvBannerRows = useMemo(() => {
    return getLocalizedDataset(sheets?.KvBanner ?? [], locale);
  }, [sheets?.KvBanner, locale]);
  const KvBannerData = useMemo(() => {
    const row = localizedKvBannerRows[0];
    return row ? {...row} : null;
  }, [localizedKvBannerRows]);
  /** 原站色块：0.4/1.0/1.2 纯色；0.6/0.8 斜向双色图；首项 3D */
  const POD_SWATCH = {
    diagonalRed:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-color-sel-01.png',
    diagonalOrange:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6.png',
    solidBrown: '#a37a6d',
    solidGrey: '#b5b5b5',
  };

  /** tab 文案去掉空格后 + `3dExhibit` 须与 exhibitDataList 的 key 一致（见 BannerExhibit.jsx） */
  const BannerExhibitData = {
    exhibitTabsList: ['XROS POD'],
    exhibitDataList: {
      XROSPOD3dExhibit: [
        {
          id: 'color1',
          color: '0.8Ω mesh pod',
          colorUrl: POD_SWATCH.diagonalRed,
          animateUrlPre:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/',
          filenameX: 'xros-pod-3d-{index}.png',
          amountX: 49,
        },
        {
          id: 'color2',
          color: '0.4Ω mesh pod (2ml)',
          bgColor: POD_SWATCH.solidBrown,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.4-2ml.png',
        },
        {
          id: 'color3',
          color: '0.4Ω mesh pod (3ml)',
          bgColor: POD_SWATCH.solidBrown,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.4-3ml.png',
        },
        {
          id: 'color4',
          color: '0.6Ω mesh pod (2ml)',
          colorUrl: POD_SWATCH.diagonalOrange,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6_mesh-2ml-3.png',
        },
        {
          id: 'color5',
          color: '0.6Ω mesh pod (3ml)',
          colorUrl: POD_SWATCH.diagonalOrange,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6_mesh-3ml-4-new.png',
        },
        {
          id: 'color6',
          color: '0.8Ω mesh pod (2ml)',
          colorUrl: POD_SWATCH.diagonalRed,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.8_mesh-2ml-2.png',
        },
        {
          id: 'color7',
          color: '0.8Ω mesh pod (3ml)',
          colorUrl: POD_SWATCH.diagonalRed,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.8_mesh-3ml-6-new.png',
        },
        {
          id: 'color8',
          color: '1.0Ω mesh pod (2ml)',
          bgColor: POD_SWATCH.solidGrey,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.0_mesh-2ml-7.png',
        },
        {
          id: 'color9',
          color: '1.0Ω mesh pod (2ml)',
          bgColor: POD_SWATCH.solidGrey,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.0_mesh-2ml-8.png',
        },
        {
          id: 'color10',
          color: '1.2Ω pod (2ml)',
          bgColor: POD_SWATCH.solidGrey,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.2-2ml-9.png',
        },
        {
          id: 'color11',
          color: '1.2Ω pod (2ml)',
          bgColor: POD_SWATCH.solidGrey,
          productUrl:
            'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.2-2ml-10.png',
        },
      ],
    },
  };
  const AntiLeakageData = {
    id: 'anti-leakage',
    title: 'Anti Leaking Anti Messing',
    description:
      'SSS Leak-Resistant Technology inside to lock the liquid\ninside and prevent from messy leakage.',
    bgPcUrl:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-pc-xrospod-1.jpg?v=1780559025',
    bgMbUrl:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-mob-xrospod-1.jpg?v=1780643277',
  };

  const ClamshellTopFillingData = {
    id: 'clamshell-top-filling',
    title: 'Clamshell Top Filling',
    description:
      'It’s extremely easy to refill your e-juice with the clamshell\ntop filling style, only one hand required, and it’s mess-free.\n\n* PTF filling system for CRC version\n\n* Side Filling System for 3ML pod',
    bgPcUrl:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-pc-xrospod-4.jpg?v=1780559025',
    bgMbUrl:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-mob-xrospod-4.png?v=1780643277',
  };

  const MaterialData = {
    id: 'pctg-material',
    title: 'PCTG Material',
    description:
      'With PCTG material makes the pod eco-friendly, and equipping a quadruple leak-proof design.',
    bgPcUrl:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-pc-xrospod-5.jpg?v=1780559025',
    bgMbUrl:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-mob-xrospod-5.jpg?v=1780643277',
  };

  const SpecificationsData = [
    {
      id: 'item-img-1',
      title: '0.4Ω MESH POD',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-1.png?v=1780639360',
      imgAlt: '0.4Ω MESH POD',
    },
    {
      id: 'item1',
      title: 'Cartridge capacity',
      description: '2ml',
    },
    {
      id: 'item2',
      title: 'Best Wattage',
      description: '25W',
    },
    {
      id: 'item-img-2',
      title: '0.4Ω MESH POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-2.png?v=1780639360',
      imgAlt: '0.4Ω MESH POD',
    },
    {
      id: 'item3',
      title: 'Cartridge capacity',
      description: '3ml',
    },
    {
      id: 'item4',
      title: 'Best Wattage',
      description: '25W',
    },
    {
      id: 'item-img-3',
      title: '0.6Ω MESH POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-3.png?v=1780639360',
      imgAlt: '0.6Ω MESH POD',
    },
    {
      id: 'item5',
      title: 'Cartridge capacity',
      description: '2ml',
    },
    {
      id: 'item6',
      title: 'Best Wattage',
      description: '21W',
    },
    {
      id: 'item-img-4',
      title: '0.6Ω MESH POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-4.png?v=1780639360',
      imgAlt: '0.6Ω MESH POD',
    },
    {
      id: 'item7',
      title: 'Cartridge capacity',
      description: '3ml',
    },
    {
      id: 'item8',
      title: 'Best Wattage',
      description: '21W',
    },
    {
      id: 'item-img-5',
      title: '0.8Ω MESH POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-5.png?v=1780639360',
      imgAlt: '0.8Ω MESH POD',
    },
    {
      id: 'item9',
      title: 'Cartridge capacity',
      description: '2ml',
    },
    {
      id: 'item10',
      title: 'Best Wattage',
      description: '16W',
    },
    {
      id: 'item-img-6',
      title: '0.8Ω MESH POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-6.png?v=1780639360',
      imgAlt: '0.8Ω MESH POD',
    },
    {
      id: 'item11',
      title: 'Cartridge capacity',
      description: '3ml',
    },
    {
      id: 'item12',
      title: 'Best Wattage',
      description: '16W',
    },
    {
      id: 'item-img-7',
      title: '1.0Ω MESH POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-7.png?v=1780639360',
      imgAlt: '1.0Ω MESH POD',
    },
    {
      id: 'item13',
      title: 'Cartridge capacity',
      description: '2ml',
    },
    {
      id: 'item14',
      title: 'Best Wattage',
      description: '12W',
    },
    {
      id: 'item-img-8',
      title: '1.0Ω MESH POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-8.png?v=1780639360',
      imgAlt: '1.0Ω MESH POD',
    },
    {
      id: 'item15',
      title: 'Cartridge capacity',
      description: '2ml',
    },
    {
      id: 'item16',
      title: 'Best Wattage',
      description: '12W',
    },
    {
      id: 'item-img-9',
      title: '1.2Ω POD ',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-specifications-9.png?v=1780639360g',
      imgAlt: '1.2Ω MESH POD',
    },
    {
      id: 'item17',
      title: 'Cartridge capacity',
      description: '2ml',
    },
    {
      id: 'item18',
      title: 'Best Wattage',
      description: '10W',
    },
  ];
  const ExplodedViewData = {
    imgUrl:
      'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-xros_pod_-exploded.png?v=1780559025',
  };
  const InTheBoxData = [
    {
      id: 'box1',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6_standard.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 0.6Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box2',
      title: '[TPD] KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6_tpd.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 0.6Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box3',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6-3ml.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 0.6Ω pod（3ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box4',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.7-3ml.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 0.7Ω pod（3ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box5',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.8_standard.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 0.8Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box6',
      title: '[TPD] KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.8_tpd.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 0.8Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box7',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.8-3ml.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 0.8Ω pod（3ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box8',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-box_1.0_standard_3852dc78-84b9-4796-8a3c-6cd6aa979b9d.png?v=1780641819',
      desc: '• 4 x VAPORESSO XROS 1.0Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box9',
      title: '[TPD] KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-box_1.0_tpd.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 1.0Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box10',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.0_standard.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 1.0Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box11',
      title: '[TPD] KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.0_tpd.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 1.0Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box12',
      title: 'KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.2_standard.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 1.2Ω pod（2ml）\n\n• 1 x User Manual',
    },
    {
      id: 'box13',
      title: '[TPD] KIT INCLUDES',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.2_tpd.png?v=1780559025',
      desc: '• 4 x VAPORESSO XROS 1.2Ω pod（2ml）\n\n• 1 x User Manual',
    },
  ];
  return (
    <div className="ui-v1 xros-pod">
      {KvBannerData ? (
        <KvBanner
          className="xros-pod_kv-banner"
          data={KvBannerData}
          handleExhibitClick={() => setIsShowExhibit(true)}
        />
      ) : null}
      {isShowExhibit ? (
        <BannerExhibit
          isShowExhibit={isShowExhibit}
          {...BannerExhibitData}
          handleExhibitClose={() => setIsShowExhibit(false)}
        />
      ) : null}
      <ProductOverview className="xros-pod_product-overview" />
      <div id="highlights" className="highlights">
        <BannerCorex />
        <BannerPod />
        <BannerBelow />
      </div>
      <BgBlockTextV1 className="xros-pod_anti-leakage" {...AntiLeakageData} />
      <BgBlockTextV1
        className="xros-pod_clamshell-top-filling"
        {...ClamshellTopFillingData}
      />
      <BgBlockTextV1 className="xros-pod_material" {...MaterialData} />
      <Specifications
        className="xros-pod_specifications"
        data={SpecificationsData}
      />
      <ExplodedView
        className="xros-pod_exploded-view"
        data={ExplodedViewData}
      />
      <InTheBox className="xros-pod_inthebox" data={InTheBoxData} />
      {children}
    </div>
  );
}
