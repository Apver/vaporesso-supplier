import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, Pagination} from 'swiper/modules';

const SLIDE_COUNT = 13;

const CHOOSE_STYLE_PAGINATION_ID = 'xros-choose-style-pagination';

function padSlideNum(n) {
  return n < 10 ? `0${n}` : `${n}`;
}

function colorThumbSrc(index0) {
  const n = index0 + 1;
  return `https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-choose-pc-color-${padSlideNum(n)}.png`;
}

function chooseSlideSrcPc(index0) {
  const n = index0 + 1;
  return `https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-choose-pc-${padSlideNum(n)}.png`;
}

function chooseSlideSrcMb(index0) {
  const n = index0 + 1;
  return `https://cdn.shopify.com/s/files/1/0703/9873/8521/files/xros-choose-mb-color-${padSlideNum(n)}.png`;
}

const paginationConfig = {
  clickable: true,
  el: `#${CHOOSE_STYLE_PAGINATION_ID}`,
  renderBullet: (index, className) => {
    const i = typeof index === 'string' ? parseInt(index, 10) : index;
    const src = colorThumbSrc(i);
    return `<span class="${className}"><img class="xros_choose_style_pagination_img" src="${src}" alt="" /></span>`;
  },
};

const autoplayConfig = {
  delay: 4000,
  disableOnInteraction: false,
};

export function ChooseStyle() {
  return (
    <div className="xros_choose_style">
      <h4 className="xros_choose_style_title">Choose Your Style</h4>
      <Swiper
        modules={[Autoplay, Pagination]}
        className="swiper-container"
        wrapperClass="swiper-wrapper"
        autoplay={autoplayConfig}
        pagination={paginationConfig}
        loop
      >
        {[...Array(SLIDE_COUNT)].map((_, i) => (
          <SwiperSlide
            key={chooseSlideSrcPc(i)}
            className="swiper-slide silver-item"
          >
            <picture>
              {chooseSlideSrcPc(i) ? (
                <source
                  media="(min-width: 1024px)"
                  srcSet={chooseSlideSrcPc(i)}
                  type="image/png"
                />
              ) : null}
              <img
                className="choose-style-img"
                src={chooseSlideSrcMb(i) || chooseSlideSrcPc(i)}
                alt=""
              />
            </picture>
          </SwiperSlide>
        ))}
      </Swiper>
      <div
        id={CHOOSE_STYLE_PAGINATION_ID}
        className="swiper-pagination xros_choose_style_pagination"
      />
    </div>
  );
}
