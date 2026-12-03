import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MOBILE_MQ = '(max-width: 1023px)';
const OP_GRADIENT = 'linear-gradient(180deg, #e2fff1 0%, #effbff 100%)';

function getPinTop() {
  const nav = document.querySelector('#proNav');
  if (nav) return Math.round(nav.getBoundingClientRect().height);
  return window.matchMedia(MOBILE_MQ).matches ? 44 : 52;
}

function syncPinSpacerBg(root) {
  const spacer = root.parentElement;
  if (spacer?.classList?.contains('pin-spacer')) {
    spacer.style.background = OP_GRADIENT;
  }
}

/**
 * VIBE PRO「One Button」模块：与 XROS 6 Interact Effortlessly 相同的
 * 卡片入场 + 面板左右层叠对齐设备动画（桌面 / 移动端均启用）。
 * PC 合并落点 = 舞台中心；移动端 = 设备自身水平中心。
 * 两端均按模块正常高度 pin（移动端 13.34rem）。
 * @param {HTMLElement} root
 * @returns {() => void}
 */
export function initVibeProOperationScroll(root) {
  if (!root) return () => {};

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

  const isMobile = () => window.matchMedia(MOBILE_MQ).matches;

  const ctx = gsap.context(() => {
    const getPanelTargetPc = (targetItem) => {
      const deviceCenter = containerBox.offsetWidth / 2;
      const itemCenterLocal =
        panel.offsetLeft + targetItem.offsetLeft + targetItem.offsetWidth / 2;
      return deviceCenter - itemCenterLocal;
    };

    const getPanelTargetMob = (targetItem) => {
      const stageRect = containerBox.getBoundingClientRect();
      const deviceRect = device.getBoundingClientRect();
      const deviceCenter =
        deviceRect.left + deviceRect.width / 2 - stageRect.left;
      const itemCenterLocal =
        panel.offsetLeft + targetItem.offsetLeft + targetItem.offsetWidth / 2;
      return deviceCenter - itemCenterLocal;
    };

    const targetOf = (item) =>
      isMobile() ? getPanelTargetMob(item) : getPanelTargetPc(item);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: `top top+=${pinTop}`,
        end: () =>
          isMobile()
            ? `+=${Math.round(window.innerHeight * (items.length * 0.55 + 0.25))}`
            : `+=${Math.round(window.innerHeight * (items.length + 1.2))}`,
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: () => syncPinSpacerBg(root),
        onEnter: () => {
          root.classList.add('enter-active', 'is-pinned');
          syncPinSpacerBg(root);
        },
        onEnterBack: () => {
          root.classList.add('enter-active', 'is-pinned');
          syncPinSpacerBg(root);
        },
        onLeave: () => {
          // 保留 enter-active，避免离开时卡片再抛出
          root.classList.remove('is-pinned');
        },
        onLeaveBack: () => {
          root.classList.remove('enter-active', 'is-pinned');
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
          x: () => targetOf(item),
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
            x: () => targetOf(prevItem) - targetOf(item),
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
  }, root);

  const refresh = () => {
    root.style.setProperty('--vibe-pro-op-pin-top', `${getPinTop()}px`);
    ScrollTrigger.refresh();
    syncPinSpacerBg(root);
  };
  const rafId = requestAnimationFrame(refresh);
  window.addEventListener('load', refresh, {once: true});

  const mql = window.matchMedia(MOBILE_MQ);
  const onBreakpoint = () => refresh();
  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', onBreakpoint);
  } else {
    mql.addListener(onBreakpoint);
  }

  const imgs = Array.from(root.querySelectorAll('img'));
  const onImg = () => refresh();
  imgs.forEach((img) => {
    if (img.complete) return;
    img.addEventListener('load', onImg, {once: true});
    img.addEventListener('error', onImg, {once: true});
  });

  return () => {
    if (typeof mql.removeEventListener === 'function') {
      mql.removeEventListener('change', onBreakpoint);
    } else {
      mql.removeListener(onBreakpoint);
    }
    cancelAnimationFrame(rafId);
    imgs.forEach((img) => {
      img.removeEventListener('load', onImg);
      img.removeEventListener('error', onImg);
    });
    const spacer = root.parentElement;
    if (spacer?.classList?.contains('pin-spacer')) {
      spacer.style.background = '';
    }
    ctx.revert();
  };
}
