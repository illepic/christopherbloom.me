import Button from '@components/controls/Button.astro';
import Cluster from './Cluster.astro';

export default { title: 'Layout/Cluster', component: Cluster };

const buttons = ['See the work', 'Résumé', 'GitHub'].map((text) => ({
  component: Button,
  props: { href: '#' },
  slots: { default: text },
}));

export const Default = { args: { slots: { default: buttons } } };

export const Centred = { args: { justify: 'center', slots: { default: buttons } } };
