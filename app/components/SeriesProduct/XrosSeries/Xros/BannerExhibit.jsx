/**
 * BannerExhibit — 电池区文案 + 3D Exhibit（Regular / CRC）数据容器。
 * @param {object | null} data — 来自 Excel sheet「BannerBattery」，结构与 Xros5 BannerBattery 一致。
 * @param {{ regular3dExhibit: object | null; ... } | null} exhibitData
 */
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';

const VIEWER_ID = 'img360';

/**
 * 将 range（1…amountX）同步到已加载的 Cloudimage 360 实例（与 root 引入的 UMD 一致）。
 * @param {number} frame1Based
 * @returns {boolean}
 */
function applyCi360Frame(frame1Based) {
  const CI360 = window.CI360;
  if (!CI360?._viewers) return false;
  const v = CI360._viewers.find((x) => x.id === VIEWER_ID);
  if (!v?.imagesLoaded) return false;
  const max = Number(v.amountX) || 1;
  const n = Math.min(max, Math.max(1, Math.round(Number(frame1Based)) || 1));
  v.activeImageX = n;
  try {
    /**
     * 必须用实例的 update() 重绘当前帧。
     * updateView(true, …) 在插件里表示「强制按 DOM 重配」，会拆 innerBox / 替换节点，不能用于滑块逐帧切换。
     */
    if (typeof v.update === 'function') {
      v.update();
    } else {
      v.updateView(false, CI360._viewers);
    }
    /* 首帧可绘制后去掉加载角标（与插件 remove360ViewIcon 行为一致） */
    if (typeof v.remove360ViewIcon === 'function') {
      v.remove360ViewIcon();
    }
  } catch {
    return false;
  }
  return true;
}

/**
 * 去掉 Cloudimage 的 360 加载角标。缓存命中时 `imagesLoaded` 很早为 true，
 * `remove360ViewIcon` 若在角标插入 DOM 之前执行会无效，需对晚到的节点再清一次。
 */
function stripExhibit360LoadingIcon() {
  if (typeof document === 'undefined') return;
  const root = document.getElementById(VIEWER_ID);
  const CI360 = window.CI360;
  const v = CI360?._viewers?.find((x) => x.id === VIEWER_ID);
  if (!root || !v?.imagesLoaded) return;
  root.querySelectorAll('.cloudimage-360-view-360-icon').forEach((el) => {
    el.remove();
  });
  if (typeof v.remove360ViewIcon === 'function') {
    v.remove360ViewIcon();
  }
}

export function BannerExhibit({
  className,
  isShowExhibit,
  exhibitTabsList,
  exhibitDataList,
  handleExhibitClose,
  children,
}) {
  const [activeColorItem, setActiveColorItem] = useState(null);
  const [activeTabItem, setActiveTabItem] = useState(exhibitTabsList[0]);
  const [frameIndex, setFrameIndex] = useState(1);
  const frameIndexRef = useRef(1);
  const ci360ReadyRef = useRef(false);
  /** 指针是否在 360 画布上按下（用于与滑块区分，避免拖滑块时误同步） */
  const pointerOnViewerRef = useRef(false);
  const viewerSyncRafRef = useRef(0);

  useEffect(() => {
    frameIndexRef.current = frameIndex;
  }, [frameIndex]);

  /** 弹层打开时禁止背后页面滚动（关闭或卸载时恢复） */
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!isShowExhibit) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;
    const scrollY = window.scrollY;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [isShowExhibit]);

  useEffect(() => {
    if (!exhibitDataList || !exhibitTabsList?.length) {
      return;
    }
    setActiveTabItem(exhibitTabsList[0]);
    const key = `${exhibitTabsList[0].replace(/\s*/g, '')}3dExhibit`;
    const rows = exhibitDataList[key];
    console.log('[BannerExhibit] key', key);
    console.log('[BannerExhibit] rows', rows);
    const item = Array.isArray(rows) ? rows[0] : null;
    setActiveColorItem(item);
    setFrameIndex(1);
    console.log('[BannerExhibit] item', item);
  }, [exhibitDataList, exhibitTabsList]);

  /** 与 Product3DViewer 一致：插件只认 `cloudimage-360` + data-folder / filename-x / amount-x */
  const cloud360 = useMemo(() => {
    if (!activeColorItem) {
      return {has: false, folder: '', filenameX: '', amountX: 0};
    }
    const rawFmt = activeColorItem.pictureFormat || 'png';
    const pictureFormat = String(rawFmt).replace(/^\./, '');
    const rawFolder =
      activeColorItem.folder || activeColorItem.animateUrlPre || '';
    const folder = rawFolder
      ? rawFolder.endsWith('/')
        ? rawFolder
        : `${rawFolder}/`
      : '';
    const filenameX =
      activeColorItem.filenameX || `image-{index}.${pictureFormat}`;
    const amountX = Number(
      activeColorItem.amountX ?? activeColorItem.animateMaxCount ?? 0,
    );
    return {
      has: Boolean(rawFolder && amountX > 0),
      folder,
      filenameX,
      amountX,
    };
  }, [activeColorItem]);

  const handleColorClick = (listItem, colorItem) => {
    setActiveColorItem(colorItem);
    setActiveTabItem(listItem);
    setFrameIndex(1);
    console.log('[BannerExhibit] colorItem', colorItem);
  };

  const handleRangeChange = useCallback((event) => {
    const next = Number(event.target.value);
    setFrameIndex(next);
    applyCi360Frame(next);
  }, []);

  useEffect(() => {
    if (!isShowExhibit || !cloud360.has) {
      ci360ReadyRef.current = false;
    }
  }, [isShowExhibit, cloud360.has]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!isShowExhibit || !cloud360.has) return;

    const ci360 = window.CI360;
    if (!ci360) return;

    const run = () => {
      try {
        if (ci360ReadyRef.current && typeof ci360.update === 'function') {
          ci360.update(VIEWER_ID, true);
        } else if (typeof ci360.add === 'function') {
          ci360.add(VIEWER_ID);
          ci360ReadyRef.current = true;
        } else if (typeof ci360.init === 'function') {
          ci360.init();
          ci360ReadyRef.current = true;
        }
      } catch {
        try {
          if (typeof ci360.add === 'function') {
            ci360.add(VIEWER_ID);
            ci360ReadyRef.current = true;
          }
        } catch {
          /* 单次初始化失败不阻断弹窗 */
        }
      }
    };

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(run);
    });
    return () => cancelAnimationFrame(raf);
  }, [
    isShowExhibit,
    cloud360.has,
    cloud360.folder,
    cloud360.filenameX,
    cloud360.amountX,
    activeColorItem?.id,
  ]);

  /**
   * 图片异步加载完成后，把当前滑块帧推到 viewer。
   * 用 ref 读 frameIndex，避免拖动滑块时因依赖变化反复重启 interval。
   */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!isShowExhibit || !cloud360.has) return;

    let cleared = false;
    const t = setInterval(() => {
      if (cleared) return;
      if (applyCi360Frame(frameIndexRef.current)) {
        clearInterval(t);
      }
    }, 160);
    const stop = setTimeout(() => {
      cleared = true;
      clearInterval(t);
    }, 8000);
    return () => {
      cleared = true;
      clearInterval(t);
      clearTimeout(stop);
    };
  }, [
    isShowExhibit,
    cloud360.has,
    cloud360.folder,
    cloud360.filenameX,
    cloud360.amountX,
    activeColorItem?.id,
  ]);

  /**
   * 已就绪后持续去掉 360 加载角标（缓存下角标常晚于 imagesLoaded 插入）。
   */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (typeof MutationObserver === 'undefined') return;
    if (!isShowExhibit || !cloud360.has) return;

    stripExhibit360LoadingIcon();

    const root = document.getElementById(VIEWER_ID);
    if (!root) return;

    const mo = new MutationObserver(() => {
      stripExhibit360LoadingIcon();
    });
    mo.observe(root, {childList: true, subtree: true});

    const poll = setInterval(stripExhibit360LoadingIcon, 120);
    const stopPoll = setTimeout(() => clearInterval(poll), 6000);

    return () => {
      mo.disconnect();
      clearInterval(poll);
      clearTimeout(stopPoll);
    };
  }, [
    isShowExhibit,
    cloud360.has,
    cloud360.folder,
    cloud360.filenameX,
    cloud360.amountX,
    activeColorItem?.id,
  ]);

  /**
   * 画布拖拽 → 滑块：在 pointerdown 于 viewer 内后监听 window 的 move/up，
   * 否则指针移出 div 后收不到 move，滑块不会跟手。
   */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!isShowExhibit || !cloud360.has) return;

    const readFrameFromViewer = () => {
      const zeroBased = window.CI360?.getActiveIndexByID?.(VIEWER_ID, 'x');
      if (typeof zeroBased !== 'number' || Number.isNaN(zeroBased)) return;
      const oneBased = zeroBased + 1;
      setFrameIndex((prev) => (prev === oneBased ? prev : oneBased));
    };

    const scheduleSyncFromViewer = () => {
      if (viewerSyncRafRef.current) return;
      viewerSyncRafRef.current = requestAnimationFrame(() => {
        viewerSyncRafRef.current = 0;
        readFrameFromViewer();
      });
    };

    const root = document.getElementById(VIEWER_ID);
    if (!root) return;

    const onViewerPointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      pointerOnViewerRef.current = true;
      readFrameFromViewer();
    };

    const onWindowPointerMove = () => {
      if (!pointerOnViewerRef.current) return;
      scheduleSyncFromViewer();
    };

    const onWindowPointerEnd = () => {
      if (!pointerOnViewerRef.current) return;
      pointerOnViewerRef.current = false;
      readFrameFromViewer();
    };

    root.addEventListener('pointerdown', onViewerPointerDown);
    window.addEventListener('pointermove', onWindowPointerMove, true);
    window.addEventListener('pointerup', onWindowPointerEnd, true);
    window.addEventListener('pointercancel', onWindowPointerEnd, true);

    const onViewerTouchStart = () => {
      pointerOnViewerRef.current = true;
      readFrameFromViewer();
    };
    const onWindowTouchMove = () => {
      if (!pointerOnViewerRef.current) return;
      scheduleSyncFromViewer();
    };
    const onWindowTouchEnd = () => {
      if (!pointerOnViewerRef.current) return;
      pointerOnViewerRef.current = false;
      readFrameFromViewer();
    };

    root.addEventListener('touchstart', onViewerTouchStart, {passive: true});
    window.addEventListener('touchmove', onWindowTouchMove, {
      capture: true,
      passive: true,
    });
    window.addEventListener('touchend', onWindowTouchEnd, true);
    window.addEventListener('touchcancel', onWindowTouchEnd, true);

    return () => {
      root.removeEventListener('pointerdown', onViewerPointerDown);
      window.removeEventListener('pointermove', onWindowPointerMove, true);
      window.removeEventListener('pointerup', onWindowPointerEnd, true);
      window.removeEventListener('pointercancel', onWindowPointerEnd, true);
      root.removeEventListener('touchstart', onViewerTouchStart);
      window.removeEventListener('touchmove', onWindowTouchMove, true);
      window.removeEventListener('touchend', onWindowTouchEnd, true);
      window.removeEventListener('touchcancel', onWindowTouchEnd, true);
      if (viewerSyncRafRef.current) {
        cancelAnimationFrame(viewerSyncRafRef.current);
        viewerSyncRafRef.current = 0;
      }
      pointerOnViewerRef.current = false;
    };
  }, [isShowExhibit, cloud360.has, activeColorItem?.id]);
  return (
    <div className={`ui-v1_exhibit ${className}`}>
      <button
        type="button"
        className="ui-v1_exhibit_close"
        onClick={handleExhibitClose}
        aria-label="Close"
      >
        <img
          src="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/3d-close.png?v=1776391190"
          alt=""
        />
      </button>
      {cloud360.has && !activeColorItem?.productUrl ? (
        <div className="ui-v1_exhibit_img-box">
          <div
            id={VIEWER_ID}
            className="cloudimage-360 ui-v1_exhibit_img-360 img-360"
            data-folder={cloud360.folder}
            data-filename-x={cloud360.filenameX}
            data-amount-x={cloud360.amountX}
            data-speed="400"
            data-drag-speed="200"
          ></div>
          <input
            className="ui-v1_exhibit_range range"
            type="range"
            id="range"
            min={1}
            max={Math.max(1, cloud360.amountX)}
            value={Math.min(frameIndex, Math.max(1, cloud360.amountX))}
            step={1}
            aria-label="Rotate 360 view"
            aria-valuemin={1}
            aria-valuemax={Math.max(1, cloud360.amountX)}
            aria-valuenow={Math.min(frameIndex, Math.max(1, cloud360.amountX))}
            onChange={handleRangeChange}
            onInput={handleRangeChange}
          />
          <span className="ui-v1_exhibit_img360-info">Take me for a spin</span>
        </div>
      ) : (
        <div
          key={`exhibit-static-${activeTabItem}-${activeColorItem?.id ?? ''}`}
          className="ui-v1_exhibit_img-box"
        >
          <div id="imgPro" className="ui-v1_exhibit_img-360 img-360">
            <img
              key={activeColorItem?.productUrl ?? ''}
              src={activeColorItem?.productUrl}
              alt={`${activeColorItem?.color} XROS`}
            />
          </div>
          <div className="ui-v1_exhibit_blank"></div>
        </div>
      )}
      <div className="ui-v1_exhibit_colors-container">
        {exhibitTabsList.map((listItem) => (
            <div className="ui-v1_exhibit_colors-row" key={listItem}>
              {exhibitTabsList.length > 1 && (
                <span className="ui-v1_exhibit_colors-title">{listItem}:</span>
              )}
              <div className="ui-v1_exhibit_color-list">
                {exhibitDataList[
                  `${listItem.replace(/\s*/g, '')}3dExhibit`
                ]?.map((colorItem) => (
                    <button
                      className={`ui-v1_exhibit_color-item ${activeColorItem?.id === colorItem.id && activeTabItem === listItem ? 'active' : ''}`}
                      key={colorItem.id}
                      onClick={() => handleColorClick(listItem, colorItem)}
                    >
                      {colorItem.colorUrl ? (
                        <img src={colorItem.colorUrl} alt={colorItem.color} />
                      ) : (
                        <div
                          className="ui-v1_exhibit_color-item-bg"
                          style={
                            colorItem.bgColor
                              ? {backgroundColor: colorItem.bgColor}
                              : {backgroundImage: colorItem.bgColorImage}
                          }
                        ></div>
                      )}
                    </button>
                ))}
              </div>
            </div>
        ))}
      </div>
      <div className="ui-v1_exhibit_color-info">
        Color: {activeColorItem?.color}
      </div>
      {children}
    </div>
  );
}
