import {useEffect, useRef} from 'react';
import {VIBE_PRO_ASSETS} from './constants';
import {initVibeProOperationScroll} from './useVibeProOperationScroll';

const CLICK_ICON =
  'https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros_6-11-8.svg';

const OPERATION_CARDS = [
  {
    id: 'modes',
    title: 'Switch Modes',
    clickText: 'Click',
    clickNum: 'x2',
    img: () => VIBE_PRO_ASSETS.opUiModes,
    delay: '100ms',
  },
  {
    id: 'lock',
    title: 'Lock',
    clickText: 'Click',
    clickNum: 'x3',
    img: () => VIBE_PRO_ASSETS.opUiLock,
    delay: '200ms',
  },
  {
    id: 'menu',
    title: 'Menu',
    clickText: 'Click',
    clickNum: 'x4',
    note: 'Long Press to Modify',
    img: () => VIBE_PRO_ASSETS.opUiMenu,
    delay: '300ms',
  },
  {
    id: 'power',
    title: 'On/Off',
    clickText: 'Click',
    clickNum: 'x5',
    img: () => VIBE_PRO_ASSETS.opUiPower,
    delay: '400ms',
  },
];

export function OperationSection() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return initVibeProOperationScroll(rootRef.current);
  }, []);

  return (
    <section className="product-vibe-pro-operation" ref={rootRef}>
      <div className="product-vibe-pro-operation__stage">
        <div className="product-vibe-pro-operation__copy">
          <h2 className="product-vibe-pro-operation__title">
            One Button, All Settings
          </h2>
          <p className="product-vibe-pro-operation__desc">
            Simple and direct controls for instant response.
          </p>
        </div>

        <div className="product-vibe-pro-operation__panel-hid">
          <div className="product-vibe-pro-operation__panel">
            <div className="product-vibe-pro-operation__list">
              {OPERATION_CARDS.map((card) => (
                <div
                  className="product-vibe-pro-operation__item"
                  key={card.id}
                >
                  <div
                    className="product-vibe-pro-operation__card"
                    style={{'--delay': card.delay}}
                  >
                    <div className="product-vibe-pro-operation__card-pic">
                      <img src={card.img()} alt="" />
                    </div>
                    <h4 className="product-vibe-pro-operation__card-title">
                      {card.title}
                    </h4>
                    <div className="product-vibe-pro-operation__clicks">
                      <div className="product-vibe-pro-operation__click-ico">
                        <img src={CLICK_ICON} alt="" />
                      </div>
                      <div className="product-vibe-pro-operation__click-cnt">
                        <span className="product-vibe-pro-operation__click-txt">
                          {card.clickText}
                        </span>
                        <span className="product-vibe-pro-operation__click-num">
                          {card.clickNum}
                        </span>
                      </div>
                    </div>
                    {card.note ? (
                      <p className="product-vibe-pro-operation__card-note">
                        {card.note}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="product-vibe-pro-operation__device">
          <img src={VIBE_PRO_ASSETS.opDevice} alt="VIBE PRO" />
        </div>
      </div>
    </section>
  );
}
