export const VIBE_PRO_CDN =
  'https://cdn.shopify.com/s/files/1/0999/4249/8609/files';

export function vibeProAsset(file, version = '1.1') {
  const v = version ? `?v=${version}` : '';
  return `${VIBE_PRO_CDN}/${file}${v}`;
}

export const VIBE_PRO_ASSETS = {
  kvPc: vibeProAsset('vibe-pro-01-kv.webp'),
  kvMob: vibeProAsset('vibe-pro-01-kv-mob.webp'),
  briefPc: vibeProAsset('vibe-pro-02-brief.webp'),
  briefMob: vibeProAsset('vibe-pro-02-brief-mob.webp'),

  salesCapacity: vibeProAsset('vibe-pro-03-1-capacity.webp'),
  salesCapacityMob: vibeProAsset('vibe-pro-03-1-capacity-mob.webp'),
  salesDual: vibeProAsset('vibe-pro-03-2-dual.webp'),
  salesDualMob: vibeProAsset('vibe-pro-03-2-dual-mob.webp'),
  salesAdaptive: vibeProAsset('vibe-pro-03-3-adaptive.webp'),
  salesAdaptiveMob: vibeProAsset('vibe-pro-03-3-adaptive-mob.webp'),
  salesAdaptiveIcon: vibeProAsset('vibe-pro-03-6-boost-icon.svg'),
  salesBoost: vibeProAsset('vibe-pro-03-4-boost.webp'),
  salesBoostMob: vibeProAsset('vibe-pro-03-4-boost-mob.webp'),
  salesBoostIcon: vibeProAsset('vibe-pro-03-4-boost-icon.svg'),
  salesPod: vibeProAsset('vibe-pro-03-5-pod.webp'),
  salesPodMob: vibeProAsset('vibe-pro-03-5-pod-mob.webp'),
  salesCompat: vibeProAsset('vibe-pro-03-6-compat.svg'),
  salesCompatMob: vibeProAsset('vibe-pro-03-6-compat-mob.svg'),

  batteryVisual: vibeProAsset('vibe-pro-04-battery-visual.webp'),
  batteryVisualMob: vibeProAsset('vibe-pro-04-battery-visual-mob.webp'),

  dualLogo: vibeProAsset('vibe-pro-05-dual-logo.svg'),
  dualEco: vibeProAsset('vibe-pro-05-dual-eco.webp'),
  dualEcoMob: vibeProAsset('vibe-pro-05-dual-eco-mob.webp'),
  dualBoost: vibeProAsset('vibe-pro-05-dual-boost.webp'),
  dualBoostMob: vibeProAsset('vibe-pro-05-dual-boost-mob.webp'),

  /* Precision 三卡视频：1080×1560=PC，1004×1200=Mob */
  precision1Pc:
    'https://cdn.shopify.com/videos/c/o/v/f27ad3aedb9842e59594f2b9265077a5.mp4',
  precision1Mob:
    'https://cdn.shopify.com/videos/c/o/v/8d2789030356437c9abbcf14e0e50a4d.mp4',
  precision2Pc:
    'https://cdn.shopify.com/videos/c/o/v/5a6653c7ff834340a074c896388c07d0.mp4',
  precision2Mob:
    'https://cdn.shopify.com/videos/c/o/v/864f4991fb264b739f0b96ea417b7c75.mp4',
  precision3Pc:
    'https://cdn.shopify.com/videos/c/o/v/ad66dd54d8f24bb3a8288273aea9370f.mp4',
  precision3Mob:
    'https://cdn.shopify.com/videos/c/o/v/e5761c23321741808a764a3ff6289ab8.mp4',

  pod06: vibeProAsset('vibe-pro-07-1-pod.webp'),
  pod08: vibeProAsset('vibe-pro-07-2-pod.webp'),
  pod10: vibeProAsset('vibe-pro-07-3-pod.webp'),

  opDevice: vibeProAsset('vibe-pro-08-device.webp'),
  opDeviceMob: vibeProAsset('vibe-pro-08-device-mob.webp'),
  opUiModes: vibeProAsset('vibe-pro-08-ui-modes.webp'),
  opUiLock: vibeProAsset('vibe-pro-08-ui-lock.webp'),
  opUiMenu: vibeProAsset('vibe-pro-08-ui-menu.webp'),
  opUiPower: vibeProAsset('vibe-pro-08-ui-power.webp'),
  opClickIcon: vibeProAsset('vibe-pro-08-click-icon.svg'),

  themesDevice: vibeProAsset('vibe-pro-09-themes-device.webp'),
  theme1: vibeProAsset('vibe-pro-09-theme-1.webp'),
  theme2: vibeProAsset('vibe-pro-09-theme-2.webp'),
  theme3: vibeProAsset('vibe-pro-09-theme-3.webp'),
  theme4: vibeProAsset('vibe-pro-09-theme-4.webp'),

  detail1: vibeProAsset('vibe-pro-10-1.webp'),
  detail2: vibeProAsset('vibe-pro-10-2.webp'),
  detail3: vibeProAsset('vibe-pro-10-3.webp'),

  /* ALL Products / EndProduct 单品图 */
  product: vibeProAsset('vibe-pro-product.webp'),
  endDevice: vibeProAsset('vibe-pro-product.webp'),
  /* 导航栏产品图 */
  navbar: vibeProAsset('vibe-pro-navbar.png'),

  /* Specs：颜色 / 尺寸 / 包装（区分 PC / Mob；CDN 实际扩展名以 Shopify 转码为准） */
  colorsPc: vibeProAsset('vibe-pro-colors-pc.jpg'),
  colorsMob1: vibeProAsset('vibe-pro-colors-mob-1.jpg'),
  colorsMob2: vibeProAsset('vibe-pro-colors-mob-2.jpg'),
  size: vibeProAsset('vibe-pro-size.jpg'),
  packageTpdPc: vibeProAsset('vibe-pro-package-tpd-pc.png'),
  packageTpdMob: vibeProAsset('vibe-pro-package-tpd-mob.png'),
  packageEuPc: vibeProAsset('vibe-pro-package-eu-pc.png'),
  packageEuMob: vibeProAsset('vibe-pro-package-eu-mob.png'),
};

export const VIBE_PRO_BRIEF = {
  title: 'Advanced Pod System with Sustained Power and Refined Flavor',
  desc: 'Featuring a 2400mAh battery, VIBE PRO grants you an uninterrupted vaping freedom, from first puff to final draw. Integrated Dual Mesh technology ensures every puff is deeply satisfying, enhanced by BOOST/ECO modes with adaptive power up to 45W. With full pod compatibility and a premium aluminum body, it combines pro-level performance with sophisticated design.',
  btnText: 'Watch the video',
  btnLink: '#',
};

export const VIBE_PRO_END_SALES = [
  {id: 's1', text: '4.5ml Capacity, 2400mAh Battery'},
  {id: 's2', text: 'DUAL MESH'},
  {id: 's3', text: 'Adaptive Power'},
  {id: 's4', text: 'BOOST/ECO\nModes'},
  {id: 's5', text: 'New 0.6Ω Pod'},
  {id: 's6', text: 'VIBE Series Pods Compatible'},
];
