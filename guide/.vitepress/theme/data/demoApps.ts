import type { ModuleId } from '../../../../gallery/catalog'

export interface DemoAppPaper {
  citation: string
  href: string
}

export interface DemoApp {
  href: string
  img: string
  title: string
  description: string
  modules: ModuleId[]
  paper?: DemoAppPaper
}

const allModules: ModuleId[] = ['autk-db', 'autk-map', 'autk-plot', 'autk-compute']

export const demoApps: DemoApp[] = [
  {
    href: '/usecases/live/provenance.html',
    img: '/imgs/provenance.png',
    title: 'Linked Views',
    description: 'Explore 24 linked charts, inspect partial selections, and write your own charts and transforms in the browser.',
    modules: ['autk-db', 'autk-map', 'autk-plot'],
  },
  {
    href: '/usecases/live/urbane.html',
    img: '/imgs/urbane.png',
    title: 'Urbane',
    description: 'Explore Manhattan indicators, import CSV observations, and compare development scenarios through view and road sky-exposure impacts.',
    modules: allModules,
    paper: {
      citation: 'Ferreira et al., IEEE VAST 2015',
      href: 'https://ieeexplore.ieee.org/abstract/document/7347636',
    },
  },
  {
    href: '/usecases/live/pulse.html',
    img: '/imgs/pulse.png',
    title: 'Urban Pulse',
    description: 'Compare urban rhythms across New York City and San Francisco with multi-resolution pulse beats, similarity search, and on-demand event-density heatmaps.',
    modules: ['autk-db', 'autk-map', 'autk-plot'],
    paper: {
      citation: 'Miranda et al., IEEE TVCG 2017',
      href: 'https://ieeexplore.ieee.org/abstract/document/7539380',
    },
  },
  {
    href: '/usecases/live/heat.html',
    img: '/imgs/heat.png',
    title: 'Land Surface Heat Analysis',
    description: 'Compare land surface temperature trends across road segments in Niterói.',
    modules: allModules,
  },
  {
    href: '/usecases/live/shadows.html',
    img: '/imgs/shadows.png',
    title: 'Shadow Profiler',
    description: 'Explore city-scale shadow accumulation in Manhattan, from instantaneous previews to scenario comparisons.',
    modules: allModules,
    paper: {
      citation: 'Miranda et al., IEEE TVCG 2019',
      href: 'https://ieeexplore.ieee.org/document/8283638',
    },
  },
]
