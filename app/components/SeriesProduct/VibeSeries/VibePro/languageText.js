import {specImg} from '~/utils/ui_v3_utils';
import {vibeProAsset} from './constants';

/**
 * Specs derived from Overview design copy.
 * Replace color / size / packing assets when Specs artboard is available.
 */
export const VibeProProductSpecData = {
  primaryProductTitle: 'VIBE PRO',
  isNoMaxWidthFinish: true,
  items: [
    {
      id: 'power',
      itemTitle: 'Power and battery',
      itemType: 'textWithImage',
      primaryTextWithImage: [
        'Max Output Power: 45W',
        'Battery Capacity: 2400 mAh',
        'Charging: Type-C',
        'Display: 0.6" TFT Screen',
      ],
    },
    {
      id: 'coil',
      itemTitle: 'Coil and pod',
      itemType: 'textWithImage',
      primaryTextWithImage: [
        'Pod Capacity: 4.5 ml',
        'Pod Resistance: 0.6Ω / 0.8Ω / 1.0Ω',
        'New 0.6Ω Pod exclusive to VIBE PRO',
        'VIBE Series Pods Compatible',
        specImg(vibeProAsset('vibe-pro-07-1-pod.png', '1796107815')),
      ],
    },
    {
      id: 'features',
      itemTitle: 'Features',
      itemType: 'textWithImage',
      primaryTextWithImage: [
        'BOOST / ECO Modes',
        'DUAL MESH',
        'Adaptive Power up to 45W',
        '3-level Airflow Control',
        'One-button operation',
      ],
    },
  ],
};
