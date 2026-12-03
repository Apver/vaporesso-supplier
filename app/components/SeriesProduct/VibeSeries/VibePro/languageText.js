import {specImg} from '~/utils/ui_v3_utils';
import {VIBE_PRO_ASSETS} from './constants';

/**
 * Specs 结构对照 XROS 6：
 * Finish → Size and weight → Power and battery → Coil and pod → Packing list
 * 单列展示；Packing 内用 <KIT INCLUDES> / <TPD Ver. KIT INCLUDES> 区分版本。
 */
export const VibeProProductSpecData = {
  primaryProductTitle: 'VIBE PRO',
  isNoMaxWidthFinish: true,
  items: [
    {
      id: 'finish',
      itemTitle: 'Finish',
      itemType: 'color',
      primaryColorImages: [VIBE_PRO_ASSETS.colorsPc],
      primaryColorTitle: [
        [
          'Space\nBlack',
          'Blue',
          'Titanium\nSilver',
          'Pink',
          'Ash\nGrey',
          'Plum\nGreen',
          'Racing\nFury',
          'Shimmering\nHues',
        ],
      ],
      primaryColorImagesMobile: [
        VIBE_PRO_ASSETS.colorsMob1,
        VIBE_PRO_ASSETS.colorsMob2,
      ],
      primaryColorTitleMobile: [
        ['Space\nBlack', 'Blue', 'Titanium\nSilver', 'Pink'],
        ['Ash\nGrey', 'Plum\nGreen', 'Racing\nFury', 'Shimmering\nHues'],
      ],
    },
    {
      id: 'size',
      itemTitle: 'Size and weight',
      itemType: 'textWithImage',
      primaryTextWithImage: [
        specImg(VIBE_PRO_ASSETS.size, VIBE_PRO_ASSETS.size),
        'Dimension: 127.57*28.50*18.30mm',
      ],
    },
    {
      id: 'power',
      itemTitle: 'Power and battery',
      itemType: 'textWithImage',
      primaryTextWithImage: [
        'Battery Capacity: 2400mAh',
        'Output Power: 45W MAX',
        'Charging: DC 5V/2A, Type-C',
        'Display: 0.6" TFT Screen',
      ],
    },
    {
      id: 'coil',
      itemTitle: 'Coil and pod',
      itemType: 'textWithImage',
      primaryTextWithImage: [
        'Pod Capacity: 4.5ml/2ml (TPD)',
        'Resistance: 0.6/0.3Ω & 0.6/0.8Ω',
      ],
    },
    {
      id: 'packing',
      itemTitle: 'Packing list',
      itemType: 'textWithImage',
      primaryTextWithImage: [
        '<KIT INCLUDES>',
        '1 x VIBE PRO Battery',
        '1 x VIBE 0.3/0.6Ω Dual Mesh Smart Pod 4.5ml(Pre-installed)',
        '1 x VIBE 0.6/0.8Ω Dual Mesh Smart Pod 4.5ml(In-box)',
        '1 x TYPE-C Cable',
        '1 x User Manual & Warranty Card',
        specImg(VIBE_PRO_ASSETS.packageEuPc, VIBE_PRO_ASSETS.packageEuMob),
        '<TPD Ver.   KIT INCLUDES>',
        '1 x VIBE PRO Battery',
        '1 x VIBE 0.3/0.6Ω Dual Mesh Smart Pod 2ml(Pre-installed)',
        '1 x VIBE 0.6/0.8Ω Dual Mesh Smart Pod 2ml(In-box)',
        '1 x TYPE-C Cable',
        '1 x User Manual & Warranty Card',
        specImg(VIBE_PRO_ASSETS.packageTpdPc, VIBE_PRO_ASSETS.packageTpdMob),
      ],
    },
  ],
};
