import {useId, useMemo} from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Pagination} from 'swiper/modules';

/** 支持真实换行、字面量 `\n`（如从 JSON 来）；非字符串则原样渲染 */
function renderSwiperBlockV1Title(title) {
  if (typeof title !== 'string') {
    return title;
  }
  const normalized = title.replace(/\\n/g, '\n');
  const lines = normalized.split(/\n/);
  const nodes = [];
  let at = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (i > 0) {
      nodes.push(<br key={`swiper-title-nl-${at}`} />);
      at += 1;
    }
    nodes.push(<span key={`swiper-title-${at}`}>{line}</span>);
    at += line.length;
  }
  return nodes;
}

/** PC 平铺列数：长度为 3 的整数倍时一行 3 个；否则为 2 的整数倍时一行 2 个；其余为 1 列 */
function getSwiperBlockV1DesktopColumns(length) {
  if (length <= 0) return 1;
  if (length % 3 === 0) return 3;
  if (length % 2 === 0) return 2;
  return 1;
}

function SwiperBlockV1SlideContent({item}) {
  return (
    <>
      <picture>
        {item.pcUrl ? (
          <source media="(min-width: 1024px)" srcSet={item.pcUrl} />
        ) : null}
        <img
          className="ui-v1_swiper_block_item_image"
          src={item.mbUrl || item.pcUrl}
          alt={item.title ?? ''}
        />
      </picture>
      {item.title ? (
        <h3 className="ui-v1_swiper_block_item_title">{item.title}</h3>
      ) : null}
      {item.description ? (
        <p className="ui-v1_swiper_block_item_description">
          {item.description}
        </p>
      ) : null}
    </>
  );
}

export function SwiperBlockV1({
  title,
  description,
  dataList = [],
  className = '',
  mobSlidesPerView = 1,
  mobSpaceBetween = 16,
  showMobPagination = true,
}) {
  const desktopCols = useMemo(
    () => getSwiperBlockV1DesktopColumns(dataList.length),
    [dataList.length],
  );

  const swiperKey = useMemo(
    () => dataList.map((item) => item.id).join('-'),
    [dataList],
  );

  const paginationElId = `ui-v1-swiper-block-pag-${useId().replace(/:/g, '')}`;
  const paginationConfig = useMemo(
    () => ({
      el: `#${paginationElId}`,
      clickable: true,
    }),
    [paginationElId],
  );

  if (!dataList.length) {
    return (
      <div className={`ui-v1_swiper_block ${className || ''}`}>
        {title ? (
          <h2 className="ui-v1_swiper_block_title">
            {renderSwiperBlockV1Title(title)}
          </h2>
        ) : null}
        {description ? (
          <p className="ui-v1_swiper_block_description">{description}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`ui-v1_swiper_block ${className}`}>
      {title ? (
        <h2 className="ui-v1_swiper_block_title">
          {renderSwiperBlockV1Title(title)}
        </h2>
      ) : null}
      {description ? (
        <p className="ui-v1_swiper_block_description">{description}</p>
      ) : null}

      <div className="ui-v1_swiper_block_mob">
        <Swiper
          key={swiperKey}
          modules={[Pagination]}
          className="swiper-container ui-v1_swiper_block_swiper"
          slidesPerView={mobSlidesPerView}
          spaceBetween={mobSpaceBetween}
          pagination={showMobPagination ? paginationConfig : false}
        >
          {dataList.map((item) => (
            <SwiperSlide
              key={item.id}
              className="swiper-slide ui-v1_swiper_block_slide"
            >
              <SwiperBlockV1SlideContent item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
        {showMobPagination ? (
          <div
            id={paginationElId}
            className="swiper-pagination ui-v1_swiper_block_pagination"
          />
        ) : null}
      </div>

      <div
        className={`ui-v1_swiper_block_desktop ui-v1_swiper_block_desktop--cols-${desktopCols}`}
      >
        {dataList.map((item) => (
          <div key={item.id} className="ui-v1_swiper_block_slide">
            <SwiperBlockV1SlideContent item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
