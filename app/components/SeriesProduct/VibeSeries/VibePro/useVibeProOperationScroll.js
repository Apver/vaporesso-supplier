import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function getPinTop() {
  const nav = document.querySelector('#proNav');
  if (nav) return Math.round(nav.getBoundingClientRect().height);
  return window.innerWidth < 1024 ? 44 : 52;
}

/**
 * VIBE PRO「One Button」模块：与 XROS 6 Interact Effortlessly 相同的
 * 卡片入场 + 面板左右层叠对齐设备动画（桌面 / 移动端均启用）。
 * @param {HTMLElement} root
 * @returns {() => void}
 */
export function initVibeProOperationScroll(root) {
  if (!root) return () => {};

  const isMobile = window.innerWidth < 1024;
  const pinTop = getPinTop();
  root.style.setProperty('--vibe-pro-op-pin-top', `${pinTop}px`);

  const q = (sel) => root.querySelector(sel);
  const panel = q('.product-vibe-pro-operation__panel');
  const containerBox = q('.product-vibe-pro-operation__stage');
  const device = q('.product-vibe-pro-operation__device');
  const items = gsap.utils.toArray(
    root.querySelectorAll('.product-vibe-pro-operation__item'),
  );

  if (!panel || !containerBox || !device || items.length === 0) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    /** 当前卡对齐设备视觉中心（含 translate(-50%)） */
    const getDeviceCenterX = () => {
      const stageRect = containerBox.getBoundingClientRect();
      const deviceRect = device.getBoundingClientRect();
      return deviceRect.left + deviceRect.width / 2 - stageRect.left;
    };

    const getPanelTarget = (targetItem) => {
      const deviceCenter = getDeviceCenterX();
      const itemCenterLocal =
        panel.offsetLeft + targetItem.offsetLeft + targetItem.offsetWidth / 2;
      return deviceCenter - itemCenterLocal;
    };

    /**
     * 历史卡相对当前卡再向左错开，避免完全重合挡住设备屏幕中间图标。
     * PC 约 0.28 卡宽（约 36px），既露出层叠又不会盖到左侧文案；移动端保持原层叠。
     */
    const getStackPeek = () =>
      isMobile ? 0 : Math.round(items[0].offsetWidth * 0.28);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: `top top+=${pinTop}`,
        end: () =>
          isMobile
            ? `+=${Math.round(window.innerHeight * (items.length + 0.6))}`
            : `+=${Math.round(window.innerHeight * (items.length + 1.2))}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => root.classList.add('enter-active'),
        onEnterBack: () => root.classList.add('enter-active'),
        onLeaveBack: () => {
          root.classList.remove('enter-active');
          items.forEach((item) => item.classList.remove('is-active'));
        },
      },
    });

    tl.to({}, {duration: 0.45});

    items.forEach((item, index) => {
      const stepLabel = `stack_step_${index}`;
      tl.add(stepLabel);

      tl.to(
        panel,
        {
          x: () => getPanelTarget(item),
          ease: 'none',
          duration: 1,
        },
        stepLabel,
      );

      for (let i = 0; i < index; i++) {
        const prevItem = items[i];
        tl.to(
          prevItem,
          {
            x: () => {
              const targetPrev = getPanelTarget(prevItem);
              const targetCurrent = getPanelTarget(item);
              return (
                targetPrev - targetCurrent - (index - i) * getStackPeek()
              );
            },
            ease: 'none',
            duration: 1,
          },
          stepLabel,
        );
      }

      tl.to(
        {},
        {
          duration: 0.01,
          onStart: () => {
            item.classList.add('is-active');
          },
          onReverseComplete: () => {
            item.classList.remove('is-active');
          },
        },
        `${stepLabel}+=0.15`,
      );
    });

    tl.to({}, {duration: 0.6});
  }, root);

  const refresh = () => {
    root.style.setProperty('--vibe-pro-op-pin-top', `${getPinTop()}px`);
    ScrollTrigger.refresh();
  };
  const rafId = requestAnimationFrame(refresh);
  window.addEventListener('load', refresh, {once: true});
  const imgs = Array.from(root.querySelectorAll('img'));
  const onImg = () => refresh();
  imgs.forEach((img) => {
    if (img.complete) return;
    img.addEventListener('load', onImg, {once: true});
    img.addEventListener('error', onImg, {once: true});
  });

  return () => {
    cancelAnimationFrame(rafId);
    imgs.forEach((img) => {
      img.removeEventListener('load', onImg);
      img.removeEventListener('error', onImg);
    });
    ctx.revert();
  };
}
