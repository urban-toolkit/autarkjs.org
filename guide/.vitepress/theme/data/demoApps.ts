import type { ModuleId } from '../../../../gallery/catalog'

const modules: ModuleId[] = ['autk-db', 'autk-map', 'autk-plot', 'autk-compute']

export const demoApps = [
  {
    href: '/usecases/live/provenance.html',
    img: '/imgs/provenance.png',
    title: 'Provenance of Linked Views',
    description: 'Explore 24 linked charts, inspect partial selections, and write your own charts and transforms in the browser.',
    modules: ['autk-db', 'autk-map', 'autk-plot'] as ModuleId[],
  },
  {
    href: '/usecases/live/urbane.html',
    img: '/imgs/urbane.png',
    title: 'Urbane — Development Explorer',
    description: 'Explore Manhattan indicators, import CSV observations, and compare development scenarios through view and road sky-exposure impacts.',
    modules,
  },
  {
    href: '/usecases/live/heat.html',
    img: '/imgs/heat.png',
    title: 'Land Surface Heat Analysis',
    description: 'Compare land surface temperature trends across road segments in Niterói.',
    modules,
  },
  {
    href: '/usecases/live/shadows.html',
    img: '/imgs/shadows.png',
    title: 'Urban Shadow Analysis',
    description: 'Explore how accumulated building shadows change across the Chicago Loop.',
    modules,
  },
]
