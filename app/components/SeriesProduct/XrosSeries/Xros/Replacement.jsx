import {useEffect, useState} from 'react';

/** PC carousel step (item 36vw + gap 2vw in ui-v1.scss) */
const REPLACEMENT_CAROUSEL_STEP_VW = 38;

/** 与 Swiper Navigation 模块 `arrowSvg` 一致；prev 由全局 navigation.css 对 .swiper-navigation-icon 旋转 */
function ReplacementNavIcon() {
  return (
    <svg
      className="swiper-navigation-icon"
      width="11"
      height="20"
      viewBox="0 0 11 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ReplacementItem({item}) {
  return (
    <div className="ui-v1_replacement_item">
      <img
        className="ui-v1_replacement_item_img"
        src={item.imgUrl}
        alt={item.title}
      />
      <div className="ui-v1_replacement_item_content">
        <p className="ui-v1_replacement_item_content_title">{item.title}</p>
        {item.link && (
          <a
            className="ui-v1_replacement_item_content_link"
            href={item.link}
            target="_blank"
            rel="noreferrer"
          >
            {item.linkText ?? 'View more'}
          </a>
        )}
      </div>
    </div>
  );
}

export function Replacement({
  replacementList,
  title = 'Replacement',
  className,
}) {
  const maxOffset = Math.max(0, replacementList.length - 2);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    setOffset((o) => Math.min(o, maxOffset));
  }, [maxOffset]);

  const list = replacementList.map((item) => (
    <ReplacementItem key={item.id} item={item} />
  ));

  return (
    <section className={`ui-v1_replacement ${className ?? ''}`}>
      <h2 className="ui-v1_title ui-v1_replacement_title">{title}</h2>
      {replacementList.length > 2 ? (
        <>
          <div className="ui-v1_replacement_swiper-box">
            <div
              className={`ui-v1_inthebox_swiper-button ui-v1_replacement_swiper-button swiper-button-prev s-hide${
                offset === 0 ? ' swiper-button-disabled' : ''
              }`}
              tabIndex={0}
              role="button"
              aria-label="Previous item"
              aria-disabled={offset === 0}
              onClick={() => setOffset((o) => Math.max(0, o - 1))}
              onKeyDown={(e) => {
                if (offset === 0) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOffset((o) => Math.max(0, o - 1));
                }
              }}
            >
              <ReplacementNavIcon />
            </div>
            <div className="ui-v1_replacement_viewport">
              <div
                className="ui-v1_replacement_box ui-v1_replacement_box--carousel-track"
                style={{
                  transform: `translate3d(-${
                    offset * REPLACEMENT_CAROUSEL_STEP_VW
                  }vw, 0, 0)`,
                }}
              >
                {list}
              </div>
            </div>
            <div
              className={`ui-v1_inthebox_swiper-button ui-v1_replacement_swiper-button swiper-button-next s-hide${
                offset >= maxOffset ? ' swiper-button-disabled' : ''
              }`}
              tabIndex={0}
              role="button"
              aria-label="Next item"
              aria-disabled={offset >= maxOffset}
              onClick={() => setOffset((o) => Math.min(maxOffset, o + 1))}
              onKeyDown={(e) => {
                if (offset >= maxOffset) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOffset((o) => Math.min(maxOffset, o + 1));
                }
              }}
            >
              <ReplacementNavIcon />
            </div>
          </div>
          <div className="ui-v1_replacement_box ui-v1_replacement_mob-scroll">
            {replacementList.map((item) => (
              <ReplacementItem key={item.id} item={item} />
            ))}
          </div>
        </>
      ) : (
        <div className="ui-v1_replacement_box">{list}</div>
      )}
    </section>
  );
}
