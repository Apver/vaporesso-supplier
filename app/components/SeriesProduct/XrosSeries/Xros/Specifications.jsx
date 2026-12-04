import {Fragment, useEffect, useRef} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Specifications({className, data}) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const box = boxRef.current;
    if (!section || !track || !box || !data?.length) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        let tween = null;

        /** 内容完全进入视区所需的横向位移 */
        const getRevealScroll = () => box.scrollWidth - track.clientWidth;
        /** 与样式 `padding-left: 13.5%` 一致：在完全展示后再多移轨道宽度的 13.5% */
        const getTailScroll = () => track.clientWidth * 0.135;
        const getMaxScroll = () => {
          const reveal = getRevealScroll();
          if (reveal <= 1) return 0;
          return reveal + getTailScroll();
        };

        const reconcile = () => {
          const maxScroll = getMaxScroll();
          if (maxScroll <= 1) {
            if (tween) {
              tween.scrollTrigger?.kill();
              tween.kill();
              tween = null;
            }
            gsap.set(box, {clearProps: 'transform'});
            return;
          }
          if (!tween) {
            tween = gsap.to(box, {
              x: () => -getMaxScroll(),
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                pin: true,
                scrub: true,
                start: 'top top',
                end: () => `+=${getMaxScroll()}`,
                invalidateOnRefresh: true,
              },
            });
          } else {
            ScrollTrigger.refresh();
          }
        };

        let roRaf = 0;
        const onResizeObserve = () => {
          cancelAnimationFrame(roRaf);
          roRaf = requestAnimationFrame(() => reconcile());
        };

        reconcile();

        const ro = new ResizeObserver(onResizeObserve);
        ro.observe(box);
        ro.observe(track);

        const imgs = box.querySelectorAll('img');
        const onImgLoad = () => reconcile();
        imgs.forEach((img) => {
          if (!img.complete) img.addEventListener('load', onImgLoad);
        });

        return () => {
          cancelAnimationFrame(roRaf);
          ro.disconnect();
          imgs.forEach((img) => {
            img.removeEventListener('load', onImgLoad);
          });
          if (tween) {
            tween.scrollTrigger?.kill();
            tween.kill();
            tween = null;
          }
          gsap.set(box, {clearProps: 'transform'});
        };
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, [data]);

  return (
    <div className={`ui-v1_specifications ${className}`} ref={sectionRef}>
      <h2 className="ui-v1_specifications_title">SPECIFICATIONS</h2>
      <div className="ui-v1_specifications_track" ref={trackRef}>
        <div className="ui-v1_specifications_box" ref={boxRef}>
          {data.map((item) => (
            <Fragment key={item.id}>
              {item.imgUrl ? (
                <div className="ui-v1_specifications_item ui-v1_specifications_img_item">
                  <img src={item.imgUrl} alt={item.imgAlt || ''} />
                </div>
              ) : (
                <div className="ui-v1_specifications_item">
                  <h4 className="ui-v1_specifications_item_title">
                    {item.title}
                  </h4>
                  <p
                    className="ui-v1_specifications_item_description"
                    style={{whiteSpace: 'pre-line'}}
                  >
                    {item.description.replace(/\n\n/g, '\n')}
                  </p>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
