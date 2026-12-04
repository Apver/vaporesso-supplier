import {useState, useMemo} from 'react';
import {getLocalizedDataset} from '~/lib/localization';
import {
  KvBanner,
  BannerExhibit,
  ProductBrief,
  CardFlex,
  BgBlockTextV1,
  SwiperBlockV1,
  BgCardTextV1,
  ChooseStyle,
  JoinTopic,
  Specifications,
  Dimensions,
  ExplodedView,
  Replacement,
  InTheBox,
} from '~/components/SeriesProduct/XrosSeries/Xros';

/**
 * XrosLayout — 调试：打印 Excel sheets 及 BannerExhibit / Regular3dExhibit / CRC3dExhibit。
 */
export function XrosLayout({children, sheets, locale}) {
  const [isShowExhibit, setIsShowExhibit] = useState(false);
  const localizedKvBannerRows = useMemo(() => {
    return getLocalizedDataset(sheets?.KvBanner ?? [], locale);
  }, [sheets?.KvBanner, locale]);
  /** KvBanner 首行里的 tab 文案，需与 sheet 名前缀一致（如 Regular → Regular3dExhibit） */
  const exhibitTabsList = useMemo(() => {
    const row = localizedKvBannerRows[0];
    if (!row?.product3dTabs) return [];
    return row.product3dTabs
      .split('\n\n')
      .map((t) => t.trim())
      .filter(Boolean);
  }, [localizedKvBannerRows]);
  /**
   * BannerExhibit 需要按 sheet 名索引的「已本地化行数组」，例如 { Regular3dExhibit: [...] }。
   * 不能对「多份 sheet 组成的数组」整体调用 getLocalizedDataset：该函数只接受「单行对象」的扁平数组。
   */
  const localizedExhibit3dDatas = useMemo(() => {
    const out = {};
    for (const tab of exhibitTabsList) {
      const key = `${tab}3dExhibit`;
      out[key] = getLocalizedDataset(sheets?.[key] ?? [], locale);
    }
    return out;
  }, [sheets, exhibitTabsList, locale]);
  const localizedProductBriefRows = useMemo(() => {
    return getLocalizedDataset(sheets?.ProductBrief ?? [], locale);
  }, [sheets?.ProductBrief, locale]);
  const localizedJoinTopicRows = useMemo(() => {
    return getLocalizedDataset(sheets?.JoinTopic ?? [], locale);
  }, [sheets?.JoinTopic, locale]);
  const localizedSpecificationsRows = useMemo(() => {
    return getLocalizedDataset(sheets?.Specifications ?? [], locale);
  }, [sheets?.Specifications, locale]);
  const localizedDimensionsRows = useMemo(() => {
    return getLocalizedDataset(sheets?.Dimensions ?? [], locale);
  }, [sheets?.Dimensions, locale]);
  const localizedExplodedViewRows = useMemo(() => {
    return getLocalizedDataset(sheets?.ExplodedView ?? [], locale);
  }, [sheets?.ExplodedView, locale]);
  const localizedInTheBoxRows = useMemo(() => {
    return getLocalizedDataset(sheets?.InTheBox ?? [], locale);
  }, [sheets?.InTheBox, locale]);
  const ProductBriefData = useMemo(() => {
    const row = localizedProductBriefRows[0];
    return row ? {...row} : null;
  }, [localizedProductBriefRows]);
  const KvBannerData = useMemo(() => {
    const row = localizedKvBannerRows[0];
    return row ? {...row} : null;
  }, [localizedKvBannerRows]);
  const JoinTopicData = useMemo(() => {
    const row = localizedJoinTopicRows[0];
    return row ? {...row} : null;
  }, [localizedJoinTopicRows]);
  const SpecificationsData = useMemo(() => {
    if (!localizedSpecificationsRows?.length) return null;
    return localizedSpecificationsRows.map((row) => {
      if (
        typeof row.description === 'string' &&
        row.description.includes('11W/16W')
      ) {
        return {
          ...row,
          description: row.description.replaceAll('11W/16W', '11W/20W'),
        };
      }
      return {...row};
    });
  }, [localizedSpecificationsRows]);
  const DimensionsData = useMemo(() => {
    return localizedDimensionsRows ? [...localizedDimensionsRows] : null;
  }, [localizedDimensionsRows]);
  const ExplodedViewData = useMemo(() => {
    const row = localizedExplodedViewRows[0];
    return row ? {...row} : null;
  }, [localizedExplodedViewRows]);
  const InTheBoxData = useMemo(() => {
    return localizedInTheBoxRows ? [...localizedInTheBoxRows] : null;
  }, [localizedInTheBoxRows]);

  const coilsList = [
    {
      id: 'coils-1',
      title: 'MESH Coils',
      description:
        'By adopting the well-developed MESH technology that guarantees you with flavor-boosting and throat hit, with maximum 20W power output.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-5-5.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-5-5.png',
    },
    {
      id: 'coils-2',
      title: 'Adjustable Airflow',
      description:
        'Allowing you to adjust the amount of airflow to get comforted with every inhalation.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-xros-hl-04.gif',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-xros-hl-04.gif',
    },
  ];
  const powerfulList = [
    {
      id: 'powerful-1',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-7-1.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-7-1.png',
    },
    {
      id: 'powerful-2',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-7-3.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-7-3.png',
    },
    {
      id: 'powerful-3',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-7-2.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-7-2.png',
    },
  ];
  const fillList = [
    {
      id: 'fill-1',
      title: 'Clamshell Top Filling',
      description:
        'It’s extremely easy to refill your e-juice with the clamshell top filling style, only one hand required, and it’s mess-free.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-2.gif',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-2.gif',
    },
    {
      id: 'fill-2',
      title: 'Dual Firing Mechanism',
      description:
        'Both draw-activated and button-activated are available in XROS, bringing optional vaping styles, and it depends on which one you wanna go with.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-3.gif',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-3.gif',
    },
    {
      id: 'fill-3',
      title: '800mAh Built-in Battery',
      description:
        'Keeping you away from the low-battery warning for longer, the mighty power of an 800mAh battery is built into the slim XROS, with the support of 1A Type-C fast charging.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-9-2.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-9-2.png',
    },
    {
      id: 'fill-4',
      title: 'Visibile Pod',
      description:
        'The visible pod helps quickly determine how much e-juice is left, saving you from a burnt coil.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-9-4.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-9-4.png',
    },
  ];
  const podList = [
    {
      id: 'pod-1',
      description:
        'The pod with PCTG material makes it eco-friendly, and equipping a quadruple leak-proof design.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-11-3.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-11-3.png',
    },
    {
      id: 'pod-2',
      description:
        'Utilizing SUS304 stainless steel for the coating, which is durable, and corrosion resistant, with exquisite texture.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-11-1.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-11-1.png',
    },
    {
      id: 'pod-3',
      description:
        'The XROS provides multiple protections to avoid potential risks.',
      pcUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-11-2.png',
      mbUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-11-2.png',
    },
  ];
  const ReplacementData = [
    {
      id: 'replacement1',
      title: 'XROS POD',
      imgUrl:
        'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-3-pod_replacement.png',
      link: 'https://www.vaporesso.com/series-product/xros-pods/xros-pod',
    },
  ];
  return (
    <div className="ui-v1 xros">
      {KvBannerData ? (
        <KvBanner
          className="xros_banner"
          data={KvBannerData}
          handleExhibitClick={() => setIsShowExhibit(true)}
        />
      ) : null}
      {isShowExhibit ? (
        <BannerExhibit
          isShowExhibit={isShowExhibit}
          exhibitTabsList={exhibitTabsList}
          exhibitDataList={localizedExhibit3dDatas}
          handleExhibitClose={() => setIsShowExhibit(false)}
        />
      ) : null}
      {ProductBriefData ? <ProductBrief data={ProductBriefData} /> : null}
      <BgBlockTextV1
        className="xros_performance x-hide"
        title="Performance"
        description="Powerful. Flavorful."
        bgPcUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-4-1.png"
        bgMbUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-mb-4-1.png"
      />
      <CardFlex className="xros_coils" dataList={coilsList} />
      <BgBlockTextV1
        className="xros_performance s-hide"
        title="Performance"
        description="Powerful. Flavorful."
        bgPcUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-4-1.png"
        bgMbUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-mb-4-1.png"
      />
      <BgCardTextV1
        className="xros_design"
        title="Design"
        description="Portable. Pocketable"
        bgPcUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-6-1.png"
        bgMbUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-mb-6-1.png"
      />
      <SwiperBlockV1
        className="xros_powerful"
        title="XROS is a powerful device of the compact design, which fits into the fifth pocket of your jeans."
        dataList={powerfulList}
      />
      <BgCardTextV1
        className="xros_ease_of_use"
        title="Ease of Use"
        description="User-friendly, Intelligence"
        bgPcUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-8-1.png"
        bgMbUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-mb-8-1.png"
      />
      <SwiperBlockV1 className="xros_fill" dataList={fillList} />
      <BgBlockTextV1
        className="xros_safety"
        title="Safety"
        description="High-tech, Durable"
        bgPcUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pc-10-1.png"
        bgMbUrl="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-mb-10-1.png"
      />
      <SwiperBlockV1 className="xros_pod" dataList={podList} />
      <ChooseStyle />
      {JoinTopicData ? <JoinTopic data={JoinTopicData} /> : null}
      {SpecificationsData ? <Specifications data={SpecificationsData} /> : null}
      {DimensionsData ? <Dimensions data={DimensionsData} /> : null}
      {ExplodedViewData ? <ExplodedView data={ExplodedViewData} /> : null}
      <Replacement title="Accessories" replacementList={ReplacementData} />
      {InTheBoxData ? <InTheBox data={InTheBoxData} /> : null}
      {children}
    </div>
  );
}
