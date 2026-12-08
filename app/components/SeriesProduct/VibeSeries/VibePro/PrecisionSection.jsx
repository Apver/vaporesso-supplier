import {useEffect, useRef} from 'react';
import {VIBE_PRO_ASSETS} from './constants';

const MOBILE_MQ = '(max-width: 1023px)';

const CARDS = [
  {
    id: 'modes',
    title: 'BOOST/ECO Modes',
    videoPc: () => VIBE_PRO_ASSETS.precision1Pc,
    videoMob: () => VIBE_PRO_ASSETS.precision1Mob,
  },
  {
    id: 'power',
    title: 'Power Adaptive Up to 45W',
    videoPc: () => VIBE_PRO_ASSETS.precision2Pc,
    videoMob: () => VIBE_PRO_ASSETS.precision2Mob,
  },
  {
    id: 'airflow',
    title: '3-level Airflow Control',
    videoPc: () => VIBE_PRO_ASSETS.precision3Pc,
    videoMob: () => VIBE_PRO_ASSETS.precision3Mob,
  },
];

/**
 * PC/Mob 按媒体查询只拉一路；进视口再 load + play，断点变化时重新选型。
 */
function AdaptivePrecisionVideo({srcPc, srcMob}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    let hasLoaded = false;

    const ensureLoad = () => {
      if (hasLoaded) return;
      hasLoaded = true;
      video.load();
    };

    const tryPlay = () => {
      ensureLoad();
      video.muted = true;
      video.play()?.catch(() => {});
    };

    const onBreakpointChange = () => {
      if (!hasLoaded) return;
      const shouldPlay = !video.paused;
      video.load();
      if (shouldPlay) tryPlay();
    };

    const mql = window.matchMedia(MOBILE_MQ);
    mql.addEventListener('change', onBreakpointChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      {threshold: 0.1, rootMargin: '160px 0px'},
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      mql.removeEventListener('change', onBreakpointChange);
    };
  }, [srcPc, srcMob]);

  return (
    <video
      ref={videoRef}
      className="product-vibe-pro-precision__video"
      muted
      loop
      playsInline
      preload="none"
    >
      <source src={srcMob} type="video/mp4" media={MOBILE_MQ} />
      <source
        src={srcPc}
        type="video/mp4"
        media="(min-width: 1024px)"
      />
    </video>
  );
}

export function PrecisionSection() {
  return (
    <section className="product-vibe-pro-precision">
      <div className="product-vibe-pro-precision__inner">
        <h2 className="product-vibe-pro-precision__title to-top">
          More Precision, Fewer Compromises
        </h2>
        <p className="product-vibe-pro-precision__desc to-top">
          Delivering accurate flavor with exceptional clarity.
        </p>
        <div className="product-vibe-pro-precision__cards">
          {CARDS.map((card) => (
            <div
              key={card.id}
              className="product-vibe-pro-precision__card to-top"
            >
              <AdaptivePrecisionVideo
                srcPc={card.videoPc()}
                srcMob={card.videoMob()}
              />
              <h3 className="product-vibe-pro-precision__card-title">
                {card.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
