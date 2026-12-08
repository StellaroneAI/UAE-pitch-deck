import rcmMetallicImg from '../assets/images/rcm_metallic_emblem_1796687500381.jpg';
import cyberMetallicImg from '../assets/images/cyber_metallic_emblem_1796687500703.jpg';
import dubaiBridgeImg from '../assets/images/dubai_bridge_metallic_1796687501672.jpg';
import captainStellarImg from '../assets/images/captain_stellar_agent_1796687502218.jpg';
import cybercopImg from '../assets/images/cybercop_agent_avatar_1796687502790.jpg';
import productPreviewImg from '../assets/images/product_architecture_preview_1796687502613.jpg';

export const MEDIA_ASSETS = {
  rcmMetallicImg,
  cyberMetallicImg,
  dubaiBridgeImg,
  captainStellarImg,
  cybercopImg,
  productPreviewImg,
} as const;

export function getProductBackdropMedia(productId: string): {
  heroImg: string;
  emblemImg: string;
  caption: string;
} {
  switch (productId) {
    case 'raavan':
    case 'onecode':
      return {
        heroImg: productPreviewImg,
        emblemImg: rcmMetallicImg,
        caption: 'RCM & Medical Coding Engine',
      };
    case 'agentix-one':
      return {
        heroImg: productPreviewImg,
        emblemImg: dubaiBridgeImg,
        caption: 'Merchant AI & Dubai Automation',
      };
    case 't37-command':
      return {
        heroImg: productPreviewImg,
        emblemImg: cyberMetallicImg,
        caption: 'Mission-Critical Field PWA',
      };
    case 'easymed':
      return {
        heroImg: productPreviewImg,
        emblemImg: rcmMetallicImg,
        caption: 'Telehealth & Clinical Intake',
      };
    case 'palai':
      return {
        heroImg: dubaiBridgeImg,
        emblemImg: rcmMetallicImg,
        caption: 'Phygital Sanctuary & Rehab Lab',
      };
    default:
      return {
        heroImg: productPreviewImg,
        emblemImg: rcmMetallicImg,
        caption: 'Behavioral & Neuro-Cognitive Intelligence',
      };
  }
}
