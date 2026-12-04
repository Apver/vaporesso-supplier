import {useEffect, useRef, useState} from 'react';

const DESKTOP_MQ = '(min-width: 1024px)';

/** 与原站 util.innerHeight() - util.getHeaderHeight() 一致 */
export function getXrosPodScreenHeight() {
  if (typeof window === 'undefined') return 0;
  const header = document.querySelector('header, .header-acc');
  const headerH = header ? header.getBoundingClientRect().height : 0;
  return window.innerHeight - headerH;
}

/** 等同 jQuery $(el).offset().top */
function getElementOffsetTop(el) {
  let top = 0;
  let node = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return top;
}

/**
 * 与原站 bannerPod / bannerCorex 一致：
 * _per = (scrollTop - _top) / (_h - self.screenH)
 * 其中 _top 为元素相对文档顶部距离，_h 为区块高度。
 */
export function getXrosPodScrollProgress(el, scrollTop, screenH) {
  if (!el) return 0;
  const elementTop = getElementOffsetTop(el);
  const h = el.offsetHeight;
  const span = Math.max(1, h - screenH);
  return (scrollTop - elementTop) / span;
}

/**
 * @param {boolean} enabled
 */
export function useXrosPodScrollProgress(enabled = true) {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(DESKTOP_MQ).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia(DESKTOP_MQ);
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled || !isDesktop) {
      setProgress(0);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el) return undefined;

    let raf = 0;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const screenH = getXrosPodScreenHeight();
      setProgress(getXrosPodScrollProgress(el, scrollTop, screenH));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [enabled, isDesktop]);

  return {sectionRef, progress, isDesktop};
}
