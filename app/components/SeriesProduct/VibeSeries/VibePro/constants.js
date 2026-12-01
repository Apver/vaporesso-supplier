export const VIBE_PRO_CDN =
  'https://cdn.shopify.com/s/files/1/0999/4249/8609/files';

export function vibeProAsset(file, version) {
  const v = version ? `?v=${version}` : '';
  return `${VIBE_PRO_CDN}/${file}${v}`;
}

export const VIBE_PRO_ASSETS = {
  kvPc: vibeProAsset('vibe-pro-01-kv.png', '1796107788'),
  kvMob: vibeProAsset('vibe-pro-01-kv.png', '1796107788'),
  briefPc: vibeProAsset('vibe-pro-02-brief.png', '1796107791'),
  briefMob: vibeProAsset('vibe-pro-02-brief.png', '1796107791'),

  salesCapacity: vibeProAsset('vibe-pro-03-1-capacity.png', '1796107792'),
  salesDual: vibeProAsset('vibe-pro-03-2-dual.png', '1796107793'),
  salesAdaptive: vibeProAsset('vibe-pro-03-3-adaptive.png', '1796107796'),
  salesBoost: vibeProAsset('vibe-pro-03-4-boost.png', '1796107797'),
  salesPod: vibeProAsset('vibe-pro-03-5-pod.png', '1796107798'),
  salesCompat: vibeProAsset('vibe-pro-03-6-compat.png', '1796107800'),

  batteryVisual: vibeProAsset('vibe-pro-04-battery-visual.png', '1796107803'),

  dualLogo: vibeProAsset('vibe-pro-05-dual-logo.png', '1796107804'),
  dualEco: vibeProAsset('vibe-pro-05-dual-eco.png', '1796107806'),
  dualBoost: vibeProAsset('vibe-pro-05-dual-boost.png', '1796107808'),

  precision1: vibeProAsset('vibe-pro-06-1.png', '1796107811'),
  precision2: vibeProAsset('vibe-pro-06-2.png', '1796107812'),
  precision3: vibeProAsset('vibe-pro-06-3.png', '1796107814'),

  pod06: vibeProAsset('vibe-pro-07-1-pod.png', '1796107815'),
  pod08: vibeProAsset('vibe-pro-07-2-pod.png', '1796107817'),
  pod10: vibeProAsset('vibe-pro-07-3-pod.png', '1796107818'),

  opDevice: vibeProAsset('vibe-pro-08-device.png', '1796107820'),
  opUiModes: vibeProAsset('vibe-pro-08-ui-modes.png', '1796107822'),
  opUiLock: vibeProAsset('vibe-pro-08-ui-lock.png', '1796107823'),
  opUiMenu: vibeProAsset('vibe-pro-08-ui-menu.png', '1796107824'),
  opUiPower: vibeProAsset('vibe-pro-08-ui-power.png', '1796107826'),

  themesDevice: vibeProAsset('vibe-pro-09-themes-device.png', '1796107827'),
  theme1: vibeProAsset('vibe-pro-09-theme-1.png', '1796107829'),
  theme2: vibeProAsset('vibe-pro-09-theme-2.png', '1796107830'),
  theme3: vibeProAsset('vibe-pro-09-theme-3.png', '1796107831'),
  theme4: vibeProAsset('vibe-pro-09-theme-4.png', '1796107833'),

  detail1: vibeProAsset('vibe-pro-10-1.png', '1796107834'),
  detail2: vibeProAsset('vibe-pro-10-2.png', '1796107836'),
  detail3: vibeProAsset('vibe-pro-10-3.png', '1796107838'),

  endDevice: vibeProAsset('vibe-pro-11-end-device.png', '1796107838'),
};

export const VIBE_PRO_BRIEF = {
  title: 'Advanced Pod System with Sustained Power And Refined Flavor',
  desc: 'Featuring a 2400mAh battery, VIBE PRO grants you an uninterrupted vaping freedom, from first puff to final draw. Integrated Dual Mesh technology ensures every puff is deeply satisfying, enhanced by BOOST/ECO modes with adaptive power up to 45W. With full pod compatibility and a premium aluminum body, it combines pro-level performance with sophisticated design.',
  btnText: 'Watch the video',
  btnLink: '#',
};

export const VIBE_PRO_END_SALES = [
  {id: 's1', text: '4.5ml Capacity, 2400mAh Battery'},
  {id: 's2', text: 'DUAL MESH'},
  {id: 's3', text: 'Adaptive Power'},
  {id: 's4', text: 'BOOST/ECO Modes'},
  {id: 's5', text: 'New 0.6Ω Pod'},
  {id: 's6', text: 'VIBE Series Pods Compatible'},
];
