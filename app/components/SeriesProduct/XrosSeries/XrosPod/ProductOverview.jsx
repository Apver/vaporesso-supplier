import {useCallback, useState} from 'react';

const COLOR_SWATCHES = [
  {
    id: '0.4-2ml',
    className: 'red-r',
    value: '0.4Ω mesh pod (2ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.4-2ml.png',
    isNew: true,
    price: '$ 23.9 (4pcs)',
  },
  {
    id: '0.4-3ml',
    className: 'red-r',
    value: '0.4Ω mesh pod (3ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.4-3ml.png',
    price: '$ 23.9 (4pcs)',
  },
  {
    id: '0.6-2ml',
    className: 'red-n',
    value: '0.6Ω mesh pod (2ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6_mesh-2ml-3.png',
    price: '$ 11.9 (2pcs)\n$ 21.9 (4pcs)',
  },
  {
    id: '0.6-3ml',
    className: 'red-n',
    value: '0.6Ω mesh pod (3ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.6_mesh-3ml-4-new.png',
    price: '$ 13.4 (2pcs)\n$ 24.9 (4pcs)',
  },
  {
    id: '0.8-2ml',
    className: 'red',
    value: '0.8Ω mesh pod (2ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.8_mesh-2ml-1.png',
    price: '$ 11.9 (2pcs)\n$ 21.9 (4pcs)',
  },
  {
    id: '0.8-3ml',
    className: 'red',
    value: '0.8Ω mesh pod (3ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-0.8_mesh-3ml-6-new.png?v=1780559025',
    price: '$ 13.4 (2pcs)\n$ 24.9 (4pcs)',
  },
  {
    id: '1.0-2ml',
    className: 'grey',
    value: '1.0Ω mesh pod (2ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.0_mesh-2ml-8.png',
    price: '$ 11.9 (2pcs)\n$ 21.9 (4pcs)',
  },
  {
    id: '1.2-2ml',
    className: 'grey',
    value: '1.2Ω pod (2ml)',
    url: 'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-1.2-2ml-10.png',
    price: '$ 11.9 (2pcs)\n$ 21.9 (4pcs)',
  },
];

const INTRO_POINTS = [
  <>
    Compatible with
    <br />
    XROS Series
  </>,
  <>
    Accurate Flavor
    <br />
    Lasting Longer
  </>,
  <>
    Anti Leaking
    <br />
    Anti Messing
  </>,
];

const NEW_LABEL_URL =
  'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-pod-web-new.png';

function parsePriceLines(price) {
  return price.split('\n').map((line) => line.trim()).filter(Boolean);
}

export function ProductOverview({className = ''}) {
  const [activeId, setActiveId] = useState(COLOR_SWATCHES[0].id);
  const active = COLOR_SWATCHES.find((s) => s.id === activeId) ?? COLOR_SWATCHES[0];
  const priceLines = parsePriceLines(active.price);

  const handleSwatchClick = useCallback((swatch) => {
    setActiveId(swatch.id);
  }, []);

  return (
    <div className={`ui-v1_product_brief ${className}`.trim()}>
      <div className="basic">
        <div className="basic-info">
          <div className="basic-box">
            <div className="color-choose">
              <div className="color-left">
                <div className="color-left-top">
                  <label className="c-label">Color</label>
                  <span className="c-value">{active.value}</span>
                  <div className="color-list">
                    {COLOR_SWATCHES.map((swatch) => (
                      <a
                        key={swatch.id}
                        href="#"
                        role="button"
                        className={`${swatch.className}${swatch.id === activeId ? ' active' : ''}${swatch.isNew ? ' new' : ''}`}
                        aria-label={swatch.value}
                        aria-pressed={swatch.id === activeId}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSwatchClick(swatch);
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div className="pro-marp">
                  <label>MSRP</label>
                  <div className="color-price-list">
                    {priceLines.map((line, index) => (
                      <span
                        key={index}
                        className={`f-36 color-price${index === 0 && priceLines.length > 1 ? ' two-color' : ''}`}
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="color-right">
                <img src={active.url} alt={active.value} className="pro" />
                {active.isNew ? (
                  <img src={NEW_LABEL_URL} alt="" className="label" />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ui-v1_product_brief_points">
        {INTRO_POINTS.map((point, index) => (
          <div className="ui-v1_product_brief_point_item" key={index}>
            {point}
          </div>
        ))}
      </div>
    </div>
  );
}
