import Badges from './Badges.astro';
import { badges } from '../data/site';

export default {
  title: 'Components/Badges',
  component: Badges,
};

export const Footer = {
  args: { items: badges },
};
