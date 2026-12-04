import {useMemo} from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Navigation} from 'swiper/modules';

const INTHEBOX_NAV_PREV = 'swiper-button-prev-inthebox-xros';
const INTHEBOX_NAV_NEXT = 'swiper-button-next-inthebox-xros';

export function InTheBox({data, className}) {
  const swiperKey = useMemo(
    () => data.map((item) => item.id).join('-'),
    [data],
  );

  return (
    <div id="inthebox" className={`inthebox banner ${className}`}>
      <h2>IN THE BOX</h2>
      <div className="swiper-box">
        <Swiper
          key={swiperKey}
          id="intheboxCon"
          className="swiper-container swiper-container-horizontal"
          wrapperTag="ul"
          modules={[Navigation]}
          slidesPerView={1}
          navigation={{
            prevEl: `.${INTHEBOX_NAV_PREV}`,
            nextEl: `.${INTHEBOX_NAV_NEXT}`,
          }}
          breakpoints={{
            220: {
              spaceBetween: 15,
            },
            1024: {
              spaceBetween: 70,
            },
          }}
          observer
          observeParents
          watchOverflow={false}
        >
          {data.map((item) => (
            <SwiperSlide key={item.id} tag="li" className="swiper-slide">
              <div className="inthebox-info">
                <h3>{item.title}</h3>
                <p style={{whiteSpace: 'pre-line'}}>
                  {item.desc.replace(/\n\n/g, '\n')}
                </p>
              </div>
              <img className="inthebox-info_img" src={item.imgUrl} alt="" />
            </SwiperSlide>
          ))}
        </Swiper>
        <div
          className={`ui-v1_inthebox_swiper-button swiper-button-prev s-hide ${INTHEBOX_NAV_PREV}`}
          tabIndex={0}
          role="button"
          aria-label="Previous slide"
        />
        <div
          className={`ui-v1_inthebox_swiper-button swiper-button-next s-hide ${INTHEBOX_NAV_NEXT}`}
          tabIndex={0}
          role="button"
          aria-label="Next slide"
        />
      </div>
    </div>
  );
}
