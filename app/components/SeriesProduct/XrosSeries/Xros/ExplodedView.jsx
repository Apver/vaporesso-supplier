import {useEffect, useMemo, useRef, useSyncExternalStore} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** 与 ui-v1 系列断点一致：移动端不做序列帧，仅静态图 */
const EXPLODED_VIEW_MOBILE_MQ = '(max-width: 1023px)';

function subscribeExplodedMobileMatch(callback) {
  const mq = window.matchMedia(EXPLODED_VIEW_MOBILE_MQ);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getExplodedMobileMatches() {
  return window.matchMedia(EXPLODED_VIEW_MOBILE_MQ).matches;
}

function getExplodedMobileServerSnapshot() {
  return false;
}

/** 支持 Excel 里用 \n\n 或单列换行 */
function parseMultilineUrls(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const double = raw
    .split('\n\n')
    .map((s) => s.trim())
    .filter(Boolean);
  if (double.length > 1) return double;
  return raw
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * @param {Record<string, unknown>} data
 * @param {number} count
 * @returns {string[] | null}
 */
function resolveSequenceFrameUrls(data, count) {
  const parsed = parseMultilineUrls(
    typeof data.sequenceFrameUrls === 'string'
      ? data.sequenceFrameUrls
      : typeof data.frameUrls === 'string'
        ? data.frameUrls
        : '',
  );
  if (parsed?.length) {
    const list = parsed.length >= count ? parsed.slice(0, count) : parsed;
    return list.length ? list : null;
  }

  if (Array.isArray(data.sequenceFrameUrls)) {
    const arr = data.sequenceFrameUrls.filter(Boolean).map(String);
    return arr.length ? arr.slice(0, count) : null;
  }

  const template =
    typeof data.sequenceUrlTemplate === 'string'
      ? data.sequenceUrlTemplate
      : typeof data.frameUrlTemplate === 'string'
        ? data.frameUrlTemplate
        : '';

  const pad = Math.max(
    1,
    Number.isFinite(Number(data.sequenceFramePad))
      ? Number(data.sequenceFramePad)
      : 5,
  );
  const start = Number.isFinite(Number(data.sequenceStartIndex))
    ? Number(data.sequenceStartIndex)
    : 1;

  if (template && (template.includes('{') || template.includes('*'))) {
    const urls = [];
    for (let i = 0; i < count; i++) {
      const n = start + i;
      const padded = String(n).padStart(pad, '0');
      urls.push(
        template
          .replace(/\{frame\}/gi, padded)
          .replace(/\{index\}/gi, String(n))
          .replace(/\{i\}/gi, String(i))
          .replace(/\*/g, padded),
      );
    }
    return urls;
  }

  const imgUrl = typeof data.imgUrl === 'string' ? data.imgUrl : '';
  if (imgUrl.includes('{frame}')) {
    const urls = [];
    for (let i = 0; i < count; i++) {
      const n = start + i;
      const padded = String(n).padStart(pad, '0');
      urls.push(imgUrl.replace(/\{frame\}/gi, padded));
    }
    return urls;
  }

  return null;
}

/** ScrollTrigger pin 行程：custom > 像素 > 按帧推算（可调倍率） */
function resolveSequenceScrollEnd(rawData, frameCount) {
  const rawStr =
    typeof rawData.sequenceScrollEnd === 'string'
      ? rawData.sequenceScrollEnd.trim()
      : '';
  if (rawStr) return rawStr;

  const pxOverride = Number(rawData.sequenceScrollPixels);
  if (Number.isFinite(pxOverride) && pxOverride > 0) {
    return `+=${Math.round(pxOverride)}px`;
  }

  const speedMultRaw = Number(rawData.sequenceScrollSpeedMult ?? 1);
  const speedMult =
    Number.isFinite(speedMultRaw) && speedMultRaw >= 0.25
      ? Math.min(Math.max(speedMultRaw, 0.25), 8)
      : 1;

  /** 基础行程：帧越多略长；数值越大越「慢」。倍率越大越「快」（同距离内缩短 end） */
  const basePct = Math.min(420, Math.max(88, 68 + frameCount * 15));
  const pct = Math.round(basePct / speedMult);
  return `+=${Math.min(480, Math.max(72, pct))}%`;
}

/**
 * start：可写完整 GSAP 串。
 * sequenceStartEarlyPx 为正表示「更早」开始 scrub：视口参考略向上（等价 top-=px）。
 */
function resolveSequenceTriggerStart(rawData) {
  const custom =
    typeof rawData.sequenceStart === 'string'
      ? rawData.sequenceStart.trim()
      : '';
  if (custom) return custom;

  const earlyRaw = Number(rawData.sequenceStartEarlyPx ?? 0);
  if (!Number.isFinite(earlyRaw) || earlyRaw === 0) return 'top top';

  const abs = Math.min(800, Math.round(Math.abs(earlyRaw)));
  return earlyRaw > 0 ? `top top-=${abs}` : `top top+=${abs}`;
}

export function ExplodedView({data, className = ''}) {
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const canvasRef = useRef(null);

  const animateCount = Number(data.animateCount);
  const useSequence = Number.isFinite(animateCount) && animateCount >= 2;

  const frameUrls = useMemo(() => {
    if (!useSequence) return null;
    return resolveSequenceFrameUrls(data, animateCount);
  }, [data, animateCount, useSequence]);

  const sequenceScrollEnd = useMemo(
    () => resolveSequenceScrollEnd(data, animateCount),
    [data, animateCount],
  );

  const sequenceTriggerStart = useMemo(
    () => resolveSequenceTriggerStart(data),
    [data],
  );

  const isMobileExplodedLayout = useSyncExternalStore(
    subscribeExplodedMobileMatch,
    getExplodedMobileMatches,
    getExplodedMobileServerSnapshot,
  );

  const showSequenceDesktop = Boolean(
    useSequence && frameUrls?.length && !isMobileExplodedLayout,
  );

  useEffect(() => {
    if (!showSequenceDesktop || !frameUrls?.length) return undefined;

    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;

    const images = frameUrls.map((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      return img;
    });

    const current = {frame: 0};
    /** @type {CanvasRenderingContext2D | null} */
    let ctx = canvas.getContext('2d');

    const frameMax = Math.max(0, images.length - 1);

    function drawableIndexForFrame(preferredIdx) {
      const p = Math.min(frameMax, Math.max(0, Math.round(preferredIdx)));
      if (images[p]?.complete && images[p]?.naturalWidth) return p;
      for (let d = 1; d <= frameMax; d++) {
        const a = p - d;
        const b = p + d;
        if (a >= 0 && images[a]?.complete && images[a]?.naturalWidth) return a;
        if (b <= frameMax && images[b]?.complete && images[b]?.naturalWidth)
          return b;
      }
      return -1;
    }

    function render() {
      if (!ctx || !canvas) return;
      const idx = drawableIndexForFrame(current.frame);
      if (idx < 0 || !canvas.width || !canvas.height) return;

      const img = images[idx];
      if (!img?.naturalWidth) return;

      /**
       * setCanvasSize 里已 ctx.setTransform(dpr,0,0,dpr,0,0)，后续坐标均为 **CSS 逻辑像素**
       *（与 clientWidth/clientHeight 一致）。勿用 canvas.width/height（位图像素），否则缩放与
       * 视口错位，改 canvas CSS 宽高时序列帧不会跟着铺满画布。
       */
      const lw = canvas.clientWidth;
      const lh = canvas.clientHeight;
      if (!lw || !lh) return;

      ctx.clearRect(0, 0, lw, lh);
      const canvasRatio = lw / lh;
      const imgRatio = img.naturalWidth / img.naturalHeight;

      let drawWidth;
      let drawHeight;
      let offsetX;
      let offsetY;

      if (canvasRatio > imgRatio) {
        drawWidth = lw;
        drawHeight = lw / imgRatio;
        offsetX = 0;
        offsetY = (lh - drawHeight) / 2;
      } else {
        drawHeight = lh;
        drawWidth = lh * imgRatio;
        offsetX = (lw - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }

    const setCanvasSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio ?? 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    };

    let resizeObserver = null;

    /** 布局稳定后再读 clientWidth/clientHeight，避免画布长期为 0×0 */
    const scheduleMeasure = (afterLayout) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setCanvasSize();
          afterLayout?.();
          ScrollTrigger.refresh();
        });
      });
    };

    const scrollEnd = sequenceScrollEnd;
    const triggerEl = triggerRef.current ?? root;

    let tween = null;
    /** @type {(() => void) | undefined} */
    let resizeRaf;

    function onResize() {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = undefined;
        setCanvasSize();
        ScrollTrigger.refresh();
      });
    }

    window.addEventListener('resize', onResize);

    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      resizeObserver = new ResizeObserver(() =>
        scheduleMeasure(() => render()),
      );
      resizeObserver.observe(canvas);
    }

    const ctxGs = gsap.context(() => {
      let loaded = 0;

      const attachScroll = () => {
        if (tween) return;
        tween = gsap.fromTo(
          current,
          {frame: 0},
          {
            frame: frameMax,
            snap: 'frame',
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: triggerEl,
              start: sequenceTriggerStart,
              end: scrollEnd,
              scrub: true,
              pin: root,
              anticipatePin: 0,
              invalidateOnRefresh: true,
              pinSpacing: true,
            },
            onUpdate: () => render(),
          },
        );
      };

      /**
       * 必须在首帧就注册 ScrollTrigger：若等全部图片 load 再创建，
       * 用户可能已滚过 start，scrub 会按当前 scroll 对齐到高 progress（像已播完）。
       */
      attachScroll();
      ScrollTrigger.refresh();

      const tryLoadDone = () => {
        loaded += 1;
        if (loaded < images.length) return;
        scheduleMeasure(() => {
          render();
          ScrollTrigger.refresh();
        });
      };

      images.forEach((img) => {
        if (img.complete && img.naturalWidth) tryLoadDone();
        else img.addEventListener('load', tryLoadDone, {once: true});
        img.addEventListener(
          'error',
          () => {
            tryLoadDone();
          },
          {once: true},
        );
      });
    }, root);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      tween?.scrollTrigger?.kill();
      tween?.kill();
      ctxGs.revert();
    };
  }, [
    animateCount,
    frameUrls,
    sequenceScrollEnd,
    sequenceTriggerStart,
    showSequenceDesktop,
  ]);

  if (!showSequenceDesktop) {
    return (
      <div className={`ui-v1_exploded_view ${className}`}>
        <h2 className="ui-v1_title">Exploded view</h2>
        {data.imgUrl ? (
          <img
            className="ui-v1_exploded_view_img"
            src={data.imgUrl}
            alt={data.imgAlt || ''}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`ui-v1_exploded_view ui-v1_exploded_view--sequence ${className}`.trim()}
    >
      <div ref={triggerRef} className="ui-v1_exploded_view_scrub_trigger" />
      <div className="ui-v1_exploded_view_sequence_inner">
        <h2 className="ui-v1_exploded_view_sequence_title ui-v1_title">
          Exploded view
        </h2>
        <div className="ui-v1_exploded_view_canvas_wrap">
          <canvas
            ref={canvasRef}
            className="ui-v1_exploded_view_canvas"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
