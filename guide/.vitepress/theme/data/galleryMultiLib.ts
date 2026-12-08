import type { ApiMode } from '../composables/useApiMode'

export interface GalleryMultiLibVariant {
  grammar?: string
  python?: string
}

/**
 * Declarative `autk-grammar` and `pyautark` equivalents for gallery examples.
 * Examples absent from this map are currently `autark`-only.
 */
export const galleryMultiLib: Record<string, GalleryMultiLibVariant> = {
  D01: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    layerRefs: [{ dataRef: 'neighborhoods' }],
  },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)

spec = ak.Spec(
    data=[neighborhoods],
    views=[ak.Map(layers=[ak.Layer(neighborhoods)])],
)
spec.widget()
`,
  },

  D02: {
    grammar: `{
  workspaces: [
    { name: 'chicago', coordinateFormat: 'EPSG:3395', precisionGrid: 0.01 },
  ],
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/chi-community-areas.geojson',
      outputTableName: 'community_areas',
      coordinateFormat: 'EPSG:4326',
      workspace: 'chicago',
    },
  ],
  map: {
    workspace: 'chicago',
    layerRefs: [{ dataRef: 'community_areas' }],
  },
}`,
    python: `import pyautark as ak

community_areas = ak.GeoJSON(
    "community_areas",
    url="/gallery/apps/data/chi-community-areas.geojson",
    coordinate_format="EPSG:4326",
)

spec = ak.Spec(
    data=[community_areas],
    views=[ak.Map(layers=[ak.Layer(community_areas)])],
)
spec.widget()
`,
  },

  D03: {
    grammar: `{
  workspaces: [
    { name: 'chicago', coordinateFormat: 'EPSG:3395', precisionGrid: 0.01 },
    { name: 'paris', coordinateFormat: 'EPSG:3395', precisionGrid: 0.01 },
  ],
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/chi-community-areas.geojson',
      outputTableName: 'areas',
      coordinateFormat: 'EPSG:4326',
      workspace: 'chicago',
    },
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/paris-arrondissements.geojson',
      outputTableName: 'areas',
      coordinateFormat: 'EPSG:4326',
      workspace: 'paris',
    },
  ],
  map: [
    { id: 'chicago_map', workspace: 'chicago', layerRefs: [{ dataRef: 'areas' }] },
    { id: 'paris_map', workspace: 'paris', layerRefs: [{ dataRef: 'areas' }] },
  ],
  layout: { type: 'horizontal', gap: 12 },
}`,
  },

  D04: {
    grammar: `{
  data: [
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/london-boroughs.csv',
      outputTableName: 'boroughs',
      geometryColumns: { wktColumnName: 'wkt', coordinateFormat: 'EPSG:4326' },
    },
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/london-tube-entrances.csv',
      outputTableName: 'entrances',
      geometryColumns: { latColumnName: 'lat', longColumnName: 'lon', coordinateFormat: 'EPSG:4326' },
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'boroughs' },
      { dataRef: 'entrances', getFnv: 'wheelchair', colorMapInterpolator: 'schemeObservable10', legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

boroughs = ak.CSV(
    "boroughs",
    url="/gallery/apps/data/london-boroughs.csv",
    geometry=ak.wkt("wkt", coordinate_format="EPSG:4326"),
)
entrances = ak.CSV(
    "entrances",
    url="/gallery/apps/data/london-tube-entrances.csv",
    geometry=ak.latlng("lat", "lon", coordinate_format="EPSG:4326"),
)

spec = ak.Spec(
    data=[boroughs, entrances],
    views=[
        ak.Map(
            layers=[
                ak.Layer(boroughs),
                ak.Layer(entrances).encode(
                    color=ak.field("wheelchair", ak.Scale(type="categorical", scheme="observable10"))
                ),
            ]
        )
    ],
)
spec.widget()
`,
  },

  B03: {
    grammar: `{
  data: [
    {
      type: 'geotiff',
      geotiffFileUrl: '/gallery/apps/data/lisbon-population-2020.tif',
      outputTableName: 'population',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'population', getFnv: 'band_1', colorMapInterpolator: 'interpolateReds', opacity: 0.85, legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

population = ak.GeoTIFF(
    "population",
    url="/gallery/apps/data/lisbon-population-2020.tif",
    coordinate_format="EPSG:4326",
)

spec = ak.Spec(
    data=[population],
    views=[
        ak.Map(
            layers=[
                ak.Layer(population)
                .encode(color=ak.field("band_1", ak.Scale(scheme="reds")))
                .style(opacity=0.85)
            ]
        )
    ],
)
spec.widget()
`,
  },

  D06: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/monaco.osm.pbf',
      outputTableName: 'monaco',
      queryArea: { bbox: [7.409, 43.724, 7.441, 43.752] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'monaco_surface' },
      { dataRef: 'monaco_parks' },
      { dataRef: 'monaco_water' },
      { dataRef: 'monaco_roads' },
      { dataRef: 'monaco_buildings' },
    ],
  },
}`,
    python: `import pyautark as ak

monaco = ak.OSM(
    "monaco",
    bbox=(7.409, 43.724, 7.441, 43.752),
    layers=["surface", "parks", "water", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/monaco.osm.pbf",
)

spec = ak.Spec(
    data=[monaco],
    views=[
        ak.Map(
            layers=[
                ak.Layer("monaco_surface"),
                ak.Layer("monaco_parks"),
                ak.Layer("monaco_water"),
                ak.Layer("monaco_roads"),
                ak.Layer("monaco_buildings"),
            ]
        )
    ],
)
spec.widget()
`,
  },

  I01: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.005, 40.712] },
      autoLoadLayers: { layers: ['surface', 'roads', 'buildings'] },
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'mnt_surface' },
      { dataRef: 'mnt_roads' },
      { dataRef: 'mnt_buildings', isPick: true, pickedComps: [0, 4, 12] },
    ],
  },
}`,
    python: `import pyautark as ak

mnt = ak.OSM(
    "mnt",
    bbox=(-74.015, 40.703, -74.005, 40.712),
    layers=["surface", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/lower_mnt.osm.pbf",
)

spec = ak.Spec(
    data=[mnt],
    views=[
        ak.Map(
            layers=[
                ak.Layer("mnt_surface"),
                ak.Layer("mnt_roads"),
                ak.Layer("mnt_buildings", id="buildings"),
            ]
        )
    ],
)
spec.widget()
`,
  },

  I02: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.005, 40.712] },
      autoLoadLayers: { layers: ['surface', 'roads', 'buildings'] },
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'mnt_surface' },
      { dataRef: 'mnt_roads' },
      { dataRef: 'mnt_buildings', isPick: true, skippedComps: [0, 1, 2, 3, 4] },
    ],
  },
}`,
    python: `import pyautark as ak

mnt = ak.OSM(
    "mnt",
    bbox=(-74.015, 40.703, -74.005, 40.712),
    layers=["surface", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/lower_mnt.osm.pbf",
)

spec = ak.Spec(
    data=[mnt],
    views=[
        ak.Map(
            layers=[
                ak.Layer("mnt_surface"),
                ak.Layer("mnt_roads"),
                ak.Layer("mnt_buildings", id="buildings"),
            ]
        )
    ],
)
spec.widget()
`,
  },

  I03: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.006, 40.711] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
    },
  ],
  map: {
    camera: {
      center: [-74.011, 40.7069],
      zoom: 13,
      motion: [
        { type: 'zoom', amount: 1.5, seconds: 2 },
        { type: 'pitch', amount: 55, seconds: 2.5, pan: 150 },
        { type: 'bearing', amount: 90, seconds: 4 },
      ],
    },
    layerRefs: [
      { dataRef: 'mnt_surface' },
      { dataRef: 'mnt_parks' },
      { dataRef: 'mnt_water' },
      { dataRef: 'mnt_roads' },
      { dataRef: 'mnt_buildings' },
    ],
  },
}`,
  },

  S01: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/berlin-ortsteile.geojson',
      outputTableName: 'berlin',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    layerRefs: [
      {
        dataRef: 'berlin',
        getFnv: 'bezirk',
        colorMapInterpolator: 'schemeObservable10',
        legend: true,
      },
    ],
  },
}`,
    python: `import pyautark as ak

berlin = ak.GeoJSON(
    "berlin",
    url="/gallery/apps/data/berlin-ortsteile.geojson",
    coordinate_format="EPSG:4326",
)

spec = ak.Spec(
    data=[berlin],
    views=[
        ak.Map(
            layers=[
                ak.Layer(berlin).encode(
                    color=ak.field("bezirk", ak.Scale(type="categorical", scheme="observable10"))
                )
            ]
        )
    ],
)
spec.widget()
`,
  },

  S03: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/venice.osm.pbf',
      outputTableName: 'venice',
      queryArea: { bbox: [12.318, 45.429, 12.345, 45.446] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
    },
  ],
  map: {
    style: 'dark',
    layerRefs: [
      { dataRef: 'venice_surface' },
      { dataRef: 'venice_parks' },
      { dataRef: 'venice_water' },
      { dataRef: 'venice_roads' },
      { dataRef: 'venice_buildings' },
    ],
  },
}`,
    python: `import pyautark as ak

venice = ak.OSM(
    "venice",
    bbox=(12.318, 45.429, 12.345, 45.446),
    layers=["surface", "parks", "water", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/venice.osm.pbf",
)

spec = ak.Spec(
    data=[venice],
    views=[
        ak.Map(
            style="dark",
            layers=[
                ak.Layer("venice_surface"),
                ak.Layer("venice_parks"),
                ak.Layer("venice_water"),
                ak.Layer("venice_roads"),
                ak.Layer("venice_buildings"),
            ],
        )
    ],
)
spec.widget()
`,
  },

  S04: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/salzburg-districts.geojson',
      outputTableName: 'districts',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/salzburg.osm.pbf',
      outputTableName: 'salzburg',
      queryArea: { bbox: [13.025, 47.785, 13.070, 47.815] },
      autoLoadLayers: { layers: ['surface', 'water', 'roads', 'buildings'] },
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'salzburg_surface' },
      { dataRef: 'salzburg_water' },
      { dataRef: 'districts', opacity: 0.45 },
      { dataRef: 'salzburg_roads' },
      { dataRef: 'salzburg_buildings', opacity: 0.85 },
    ],
  },
}`,
    python: `import pyautark as ak

districts = ak.GeoJSON(
    "districts",
    url="/gallery/apps/data/salzburg-districts.geojson",
    coordinate_format="EPSG:4326",
)
salzburg = ak.OSM(
    "salzburg",
    bbox=(13.025, 47.785, 13.070, 47.815),
    layers=["surface", "water", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/salzburg.osm.pbf",
)

spec = ak.Spec(
    data=[districts, salzburg],
    views=[
        ak.Map(
            layers=[
                ak.Layer("salzburg_surface"),
                ak.Layer("salzburg_water"),
                ak.Layer(districts).style(opacity=0.45),
                ak.Layer("salzburg_roads"),
                ak.Layer("salzburg_buildings").style(opacity=0.85),
            ]
        )
    ],
)
spec.widget()
`,
  },

  B01: {
    grammar: `{
  map: {
    basemap: { source: 'openStreetMap' },
    camera: { center: [-74.010, 40.707], zoom: 14 },
    layerRefs: [],
  },
}`,
  },

  B02: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.005, 40.712] },
      autoLoadLayers: { layers: ['roads', 'buildings'] },
    },
  ],
  map: {
    basemap: { source: 'openStreetMap' },
    layerRefs: [
      { dataRef: 'mnt_roads' },
      { dataRef: 'mnt_buildings', opacity: 0.85 },
    ],
  },
}`,
    python: `import pyautark as ak

mnt = ak.OSM(
    "mnt",
    bbox=(-74.015, 40.703, -74.005, 40.712),
    layers=["roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/lower_mnt.osm.pbf",
)

spec = ak.Spec(
    data=[mnt],
    views=[
        ak.Map(
            basemap=ak.Basemap("openStreetMap"),
            layers=[
                ak.Layer("mnt_roads"),
                ak.Layer("mnt_buildings").style(opacity=0.85),
            ],
        )
    ],
)
spec.widget()
`,
  },

  T04: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/niteroi.osm.pbf',
      outputTableName: 'niteroi',
      queryArea: { bbox: [-43.135, -22.915, -43.095, -22.885] },
      autoLoadLayers: { layers: ['surface', 'water', 'roads', 'buildings'] },
    },
    {
      type: 'geotiff',
      geotiffFileUrl: '/gallery/apps/data/niteroi-elevation.tif',
      outputTableName: 'dem',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    terrain: { dataRef: 'dem' },
    camera: { pitch: 30, bearing: 0 },
    layerRefs: [
      { dataRef: 'niteroi_surface' },
      { dataRef: 'niteroi_water' },
      { dataRef: 'niteroi_roads' },
      { dataRef: 'niteroi_buildings' },
    ],
  },
}`,
  },

  P01: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'bar1',
    dataRef: 'neighborhoods',
    mark: 'bar',
    axis: ['shape_area', '@transform'],
    axisLabels: ['Area range', 'Neighborhoods'],
    transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
    title: 'Neighborhoods by area',
    width: 600,
    height: 320,
    events: ['click'],
  },
  links: [{ source: 'bar1', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
sel = ak.point("bar1")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.Histogram(
            source=neighborhoods,
            x="shape_area",
            bins=8,
            title="Neighborhoods by area",
            width=600,
            height=320,
            selection=sel,
        ),
    ],
    links=[ak.Link(sel, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  P02: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'scatter1',
    dataRef: 'neighborhoods',
    mark: 'scatter',
    axis: ['shape_leng', 'shape_area'],
    axisLabels: ['Perimeter', 'Area'],
    title: 'Brush points to select neighborhoods',
    width: 600,
    height: 320,
    events: ['brush'],
  },
  links: [{ source: 'scatter1', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
brush = ak.interval("scatter1")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.Scatterplot(
            source=neighborhoods,
            x="shape_leng",
            y="shape_area",
            title="Brush points to select neighborhoods",
            width=600,
            height=320,
            selection=brush,
        ),
    ],
    links=[ak.Link(brush, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  P03: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'hist1',
    dataRef: 'neighborhoods',
    mark: 'bar',
    axis: ['shape_area', '@transform'],
    axisLabels: ['Area range', 'Count'],
    transform: { preset: 'binning-1d', options: { bins: 10, reducer: 'count' } },
    title: 'Brush histogram bins',
    width: 600,
    height: 320,
    events: ['brushX'],
  },
  links: [{ source: 'hist1', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
brush = ak.interval("hist1")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.Histogram(
            source=neighborhoods,
            x="shape_area",
            bins=10,
            title="Brush histogram bins",
            width=600,
            height=320,
            selection=brush,
        ),
    ],
    links=[ak.Link(brush, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  P04: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'heat1',
    dataRef: 'neighborhoods',
    mark: 'heatmatrix',
    axis: ['shape_leng', 'shape_area'],
    axisLabels: ['Perimeter', 'Area'],
    color: '@transform',
    transform: { preset: 'binning-2d', options: { binsX: 10, binsY: 10, reducer: 'count' } },
    title: '2D metric distribution',
    width: 600,
    height: 340,
    events: ['click'],
  },
  links: [{ source: 'heat1', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
sel = ak.point("heat1")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.Heatmatrix(
            source=neighborhoods,
            x="shape_leng",
            y="shape_area",
            bins_x=10,
            bins_y=10,
            reducer="count",
            title="2D metric distribution",
            width=600,
            height=340,
            selection=sel,
        ),
    ],
    links=[ak.Link(sel, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  P05: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'table1',
    dataRef: 'neighborhoods',
    mark: 'table',
    axis: ['ntaname', 'shape_area', 'shape_leng'],
    axisLabels: ['Neighborhood', 'Area', 'Perimeter'],
    transform: { preset: 'sort', options: { column: 'shape_area', direction: 'desc' } },
    width: 600,
    height: 320,
    events: ['click'],
  },
  links: [{ source: 'table1', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
sel = ak.point("table1")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.Table(
            source=neighborhoods,
            columns=["ntaname", "shape_area", "shape_leng"],
            sort={"column": "shape_area", "direction": "desc"},
            width=600,
            height=320,
            selection=sel,
        ),
    ],
    links=[ak.Link(sel, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  P06: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'pc1',
    dataRef: 'neighborhoods',
    mark: 'parallel-coordinates',
    axis: ['shape_area', 'shape_leng'],
    axisLabels: ['Area', 'Perimeter'],
    title: 'Brush any axis',
    width: 600,
    height: 320,
    events: ['brushY'],
  },
  links: [{ source: 'pc1', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
brush = ak.interval("pc1")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.ParallelCoordinates(
            source=neighborhoods,
            columns=["shape_area", "shape_leng"],
            title="Brush any axis",
            width=600,
            height=320,
            selection=brush,
        ),
    ],
    links=[ak.Link(brush, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  P07: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/noise_manhattan_clean.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude', coordinateFormat: 'EPSG:4326' },
    },
    {
      type: 'join',
      dataRef: 'neighborhoods',
      joinDataRef: 'noise',
      spatialPredicate: 'INTERSECT',
      groupBy: [
        { column: 'key', aggregateFn: 'count' },
        { column: 'date', aggregateFn: 'collect' },
      ],
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', getFnv: 'sjoin.count.noise', isPick: true, legend: true }],
  },
  plot: {
    id: 'events1',
    dataRef: 'neighborhoods',
    mark: 'linechart',
    axis: ['sjoin.collect.noise', '@transform'],
    axisLabels: ['Date', 'Reports'],
    transform: { preset: 'binning-events', options: { timestamp: 'date', resolution: 'day', reducer: 'count' } },
    title: 'Daily Manhattan noise reports',
    width: 600,
    height: 320,
    margins: { left: 56, right: 20, top: 44, bottom: 96 },
    events: ['brushX'],
  },
  links: [{ source: 'events1', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
noise = ak.CSV(
    "noise",
    url="/gallery/apps/data/noise_manhattan_clean.csv",
    geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"),
)
brush = ak.interval("events1")

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[
        ak.SpatialJoin(
            root=neighborhoods,
            join=noise,
            group_by=[ak.count("key"), ak.collect("date")],
        )
    ],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods, id="neighborhoods").encode(
                    color=ak.field("sjoin.count.noise", ak.Scale(scheme="reds"))
                )
            ]
        ),
        ak.EventSeries(
            source=neighborhoods,
            events="sjoin.collect.noise",
            timestamp="date",
            resolution="day",
            reducer="count",
            title="Daily Manhattan noise reports",
            width=600,
            height=320,
            margins={"left": 56, "right": 20, "top": 44, "bottom": 96},
            selection=brush,
        ),
    ],
    links=[ak.Link(brush, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  P09: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: [
    {
      id: 'scatter1',
      dataRef: 'neighborhoods',
      mark: 'scatter',
      axis: ['shape_leng', 'shape_area'],
      axisLabels: ['Perimeter', 'Area'],
      title: 'Scatterplot',
      width: 560,
      height: 300,
      events: ['brush'],
    },
    {
      id: 'hist1',
      dataRef: 'neighborhoods',
      mark: 'bar',
      axis: ['shape_area', '@transform'],
      axisLabels: ['Area range', 'Count'],
      transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
      title: 'Histogram',
      width: 560,
      height: 300,
      events: ['click'],
    },
  ],
  links: [
    { source: 'scatter1', target: 'map1', layer: 'neighborhoods' },
    { source: 'hist1', target: 'map1', layer: 'neighborhoods' },
  ],
  layout: { type: 'vertical', gap: 12 },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
brush = ak.interval("scatter1")
click = ak.point("hist1")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.Scatterplot(
            source=neighborhoods,
            x="shape_leng",
            y="shape_area",
            title="Scatterplot",
            width=560,
            height=300,
            selection=brush,
        ),
        ak.Histogram(
            source=neighborhoods,
            x="shape_area",
            bins=8,
            title="Histogram",
            width=560,
            height=300,
            selection=click,
        ),
    ],
    links=[
        ak.Link(brush, target="neighborhoods"),
        ak.Link(click, target="neighborhoods"),
    ],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`,
  },

  A01: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/noise_manhattan_clean.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude', coordinateFormat: 'EPSG:4326' },
    },
    {
      type: 'join',
      dataRef: 'neighborhoods',
      joinDataRef: 'noise',
      spatialPredicate: 'INTERSECT',
      groupBy: [{ column: 'key', aggregateFn: 'count' }],
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods', getFnv: 'sjoin.count.noise', colorMapInterpolator: 'interpolateReds', legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
noise = ak.CSV(
    "noise",
    url="/gallery/apps/data/noise_manhattan_clean.csv",
    geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"),
)

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[
        ak.SpatialJoin(root=neighborhoods, join=noise, group_by=[ak.count("key")])
    ],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods).encode(
                    color=ak.field("sjoin.count.noise", ak.Scale(scheme="reds"))
                )
            ]
        )
    ],
)
spec.widget()
`,
  },

  A02: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/noise.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'Latitude', longColumnName: 'Longitude', coordinateFormat: 'EPSG:4326' },
    },
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/parking.csv',
      outputTableName: 'parking',
      geometryColumns: { latColumnName: 'Latitude', longColumnName: 'Longitude', coordinateFormat: 'EPSG:4326' },
    },
    {
      type: 'join',
      dataRef: 'neighborhoods',
      joinDataRef: 'noise',
      spatialPredicate: 'INTERSECT',
      groupBy: [{ column: 'Unique Key', aggregateFn: 'count' }],
    },
    {
      type: 'join',
      dataRef: 'neighborhoods',
      joinDataRef: 'parking',
      spatialPredicate: 'INTERSECT',
      groupBy: [{ column: 'Unique Key', aggregateFn: 'count' }],
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods', getFnv: 'sjoin.count.parking', colorMapInterpolator: 'interpolateBlues', legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
noise = ak.CSV(
    "noise",
    url="/gallery/apps/data/noise.csv",
    geometry=ak.latlng("Latitude", "Longitude", coordinate_format="EPSG:4326"),
)
parking = ak.CSV(
    "parking",
    url="/gallery/apps/data/parking.csv",
    geometry=ak.latlng("Latitude", "Longitude", coordinate_format="EPSG:4326"),
)

spec = ak.Spec(
    data=[neighborhoods, noise, parking],
    transforms=[
        ak.SpatialJoin(root=neighborhoods, join=noise, group_by=[ak.count("Unique Key")]),
        ak.SpatialJoin(root=neighborhoods, join=parking, group_by=[ak.count("Unique Key")]),
    ],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods).encode(
                    color=ak.field("sjoin.count.parking", ak.Scale(scheme="blues"))
                )
            ]
        )
    ],
)
spec.widget()
`,
  },

  A03: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.005, 40.712] },
      autoLoadLayers: { layers: ['surface', 'roads', 'buildings'] },
    },
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/noise_manhattan_clean.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude', coordinateFormat: 'EPSG:4326' },
    },
    {
      type: 'join',
      dataRef: 'mnt_buildings',
      joinDataRef: 'noise',
      near: { distance: 200 },
      groupBy: [{ column: 'key', aggregateFn: 'count' }],
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'mnt_surface' },
      { dataRef: 'mnt_roads' },
      { dataRef: 'mnt_buildings', getFnv: 'sjoin.count.noise', colorMapInterpolator: 'interpolateReds', legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

mnt = ak.OSM(
    "mnt",
    bbox=(-74.015, 40.703, -74.005, 40.712),
    layers=["surface", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/lower_mnt.osm.pbf",
)
noise = ak.CSV(
    "noise",
    url="/gallery/apps/data/noise_manhattan_clean.csv",
    geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"),
)

spec = ak.Spec(
    data=[mnt, noise],
    transforms=[
        ak.SpatialJoin(
            root="mnt_buildings",
            join=noise,
            near=ak.Near(200),
            group_by=[ak.count("key")],
        )
    ],
    views=[
        ak.Map(
            layers=[
                ak.Layer("mnt_surface"),
                ak.Layer("mnt_roads"),
                ak.Layer("mnt_buildings").encode(
                    color=ak.field("sjoin.count.noise", ak.Scale(scheme="reds"))
                ),
            ]
        )
    ],
)
spec.widget()
`,
  },

  A04: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/gallery/apps/data/noise_manhattan_clean.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude', coordinateFormat: 'EPSG:4326' },
    },
    {
      type: 'heatmap',
      outputTableName: 'noise_heat',
      joinDataRef: 'noise',
      near: { distance: 400 },
      grid: { rows: 60, columns: 24 },
      groupBy: [{ column: 'key', aggregateFn: 'count' }],
      smoothingSigma: 1,
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods' },
      { dataRef: 'noise_heat', getFnv: 'band_1', colorMapInterpolator: 'interpolateReds', legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
noise = ak.CSV(
    "noise",
    url="/gallery/apps/data/noise_manhattan_clean.csv",
    geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"),
)
heat = ak.Heatmap(
    source=noise,
    output="noise_heat",
    near=ak.Near(400),
    grid={"rows": 60, "columns": 24},
    group_by=[ak.count("key")],
)

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[heat],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods),
                ak.Layer("noise_heat").encode(
                    color=ak.field("band_1", ak.Scale(scheme="reds"))
                ),
            ]
        )
    ],
)
spec.widget()
`,
  },

  A05: {
    grammar: `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  compute: [
    {
      dataRef: 'neighborhoods',
      attributes: { area: 'shape_area', perimeter: 'shape_leng' },
      outputColumnName: 'compactness',
      wgslFunction: 'return (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods', getFnv: 'compute.compactness', colorMapInterpolator: 'interpolateBlues', legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
compactness = ak.Compute.gpgpu(
    source=neighborhoods,
    variable_mapping={"area": "shape_area", "perimeter": "shape_leng"},
    result_field="compactness",
    wgsl_body="return (4.0 * 3.1415927 * area) / (perimeter * perimeter);",
)

spec = ak.Spec(
    data=[neighborhoods],
    transforms=[compactness],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods).encode(
                    color=ak.field("compute.compactness", ak.Scale(scheme="blues"))
                )
            ]
        )
    ],
)
spec.widget()
`,
  },

  A06: {
    grammar: `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/gallery/apps/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.003, 40.713] },
      autoLoadLayers: { layers: ['roads', 'buildings'] },
    },
  ],
  compute: [
    {
      type: 'render',
      outputTableName: 'sky',
      layers: [{ id: 'buildings', dataRef: 'mnt_buildings', type: 'buildings' }],
      viewpoints: { dataRef: 'mnt_roads', sampling: { directions: 4 } },
      aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
      tileSize: 64,
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'mnt_buildings', opacity: 0.35 },
      { dataRef: 'sky', getFnv: 'compute.render.classes.sky', colorMapInterpolator: 'interpolateBlues', width: 14, legend: true },
    ],
  },
}`,
    python: `import pyautark as ak

mnt = ak.OSM(
    "mnt",
    bbox=(-74.015, 40.703, -74.003, 40.713),
    layers=["roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/lower_mnt.osm.pbf",
)
sky = ak.Compute.render(
    output="sky",
    layers=[{"id": "buildings", "source": "mnt_buildings", "type": "buildings"}],
    viewpoints={"source": "mnt_roads", "sampling": {"directions": 4}},
    aggregation={"type": "classes", "includeBackground": True, "backgroundLayerType": "sky"},
    tile_size=64,
)

spec = ak.Spec(
    data=[mnt],
    transforms=[sky],
    views=[
        ak.Map(
            layers=[
                ak.Layer("mnt_buildings").style(opacity=0.35),
                ak.Layer("sky")
                .encode(color=ak.field("compute.render.classes.sky", ak.Scale(scheme="blues")))
                .style(width=14),
            ]
        )
    ],
)
spec.widget()
`,
  },
}

export const galleryFocus: Record<string, { grammar?: string; python?: string }> = {
  D01: {
    grammar: `// Load a GeoJSON file and render it as a map layer
data: [{
  type: 'geojson',
  geojsonFileUrl: '/gallery/apps/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
  coordinateFormat: 'EPSG:4326',
}],
map: { layerRefs: [{ dataRef: 'neighborhoods' }] },`,
    python: `# Load a GeoJSON source and bind it to a map layer
neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/gallery/apps/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
ak.Map(layers=[ak.Layer(neighborhoods)])`,
  },
  D02: {
    grammar: `// Project longitude/latitude input into the workspace CRS (EPSG:3395)
workspaces: [{
  name: 'chicago',
  coordinateFormat: 'EPSG:3395',  // target projected CRS
  precisionGrid: 0.01,
}],
data: [{
  type: 'geojson',
  geojsonFileUrl: '/gallery/apps/data/chi-community-areas.geojson',
  outputTableName: 'community_areas',
  coordinateFormat: 'EPSG:4326',  // source longitude/latitude
  workspace: 'chicago',
}],`,
    python: `# Declare the source CRS so Autark projects it into the workspace CRS
community_areas = ak.GeoJSON(
    "community_areas",
    url="/gallery/apps/data/chi-community-areas.geojson",
    coordinate_format="EPSG:4326",  # source longitude/latitude
)`,
  },
  D03: {
    grammar: `// Isolate each city in its own workspace so table names ('areas') never collide
workspaces: [
  { name: 'chicago', coordinateFormat: 'EPSG:3395', precisionGrid: 0.01 },
  { name: 'paris', coordinateFormat: 'EPSG:3395', precisionGrid: 0.01 },
],
map: [
  { id: 'chicago_map', workspace: 'chicago', layerRefs: [{ dataRef: 'areas' }] },
  { id: 'paris_map', workspace: 'paris', layerRefs: [{ dataRef: 'areas' }] },
],`,
  },
  D04: {
    grammar: `// Load WKT polygons and lat/lon points from CSV files
data: [
  {
    type: 'csv',
    csvFileUrl: '/gallery/apps/data/london-boroughs.csv',
    outputTableName: 'boroughs',
    geometryColumns: { wktColumnName: 'wkt', coordinateFormat: 'EPSG:4326' },
  },
  {
    type: 'csv',
    csvFileUrl: '/gallery/apps/data/london-tube-entrances.csv',
    outputTableName: 'entrances',
    geometryColumns: { latColumnName: 'lat', longColumnName: 'lon', coordinateFormat: 'EPSG:4326' },
  },
],`,
    python: `# Parse WKT and lat/lon CSV columns with ak.wkt() and ak.latlng()
boroughs = ak.CSV(
    "boroughs",
    url="/gallery/apps/data/london-boroughs.csv",
    geometry=ak.wkt("wkt", coordinate_format="EPSG:4326"),
)
entrances = ak.CSV(
    "entrances",
    url="/gallery/apps/data/london-tube-entrances.csv",
    geometry=ak.latlng("lat", "lon", coordinate_format="EPSG:4326"),
)`,
  },
  B03: {
    grammar: `// Load a GeoTIFF raster and color band_1 with a sequential palette
data: [{
  type: 'geotiff',
  geotiffFileUrl: '/gallery/apps/data/lisbon-population-2020.tif',
  outputTableName: 'population',
  coordinateFormat: 'EPSG:4326',
}],
map: {
  layerRefs: [{
    dataRef: 'population',
    getFnv: 'band_1',
    colorMapInterpolator: 'interpolateReds',
    opacity: 0.85,
  }],
},`,
    python: `# Load a GeoTIFF raster and encode band_1 on the map
population = ak.GeoTIFF(
    "population",
    url="/gallery/apps/data/lisbon-population-2020.tif",
    coordinate_format="EPSG:4326",
)
ak.Layer(population).encode(
    color=ak.field("band_1", ak.Scale(scheme="reds"))
).style(opacity=0.85)`,
  },
  D06: {
    grammar: `// Extract OSM layers directly from a bundled .osm.pbf file (no Overpass API)
{
  type: 'osm',
  pbfFileUrl: '/gallery/apps/data/monaco.osm.pbf',
  outputTableName: 'monaco',
  queryArea: { bbox: [7.409, 43.724, 7.441, 43.752] },
  autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
}`,
    python: `# Query a local .osm.pbf extract offline via source="pbf"
monaco = ak.OSM(
    "monaco",
    bbox=(7.409, 43.724, 7.441, 43.752),
    layers=["surface", "parks", "water", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/gallery/apps/data/monaco.osm.pbf",
)`,
  },
  I01: {
    grammar: `// Enable double-click picking and pre-select specific building indices
layerRefs: [
  { dataRef: 'mnt_buildings', isPick: true, pickedComps: [0, 4, 12] },
]`,
    python: `# Give the layer an id to observe or drive picked buildings in Jupyter (w.pick / w.picked)
ak.Map(layers=[ak.Layer("mnt_buildings", id="buildings")])`,
  },
  I02: {
    grammar: `// Hide specific building indices without reloading the layer
layerRefs: [
  { dataRef: 'mnt_buildings', isPick: true, skippedComps: [0, 1, 2, 3, 4] },
]`,
    python: `# Name the layer to hide/restore features reactively in Jupyter via w.hidden
ak.Map(layers=[ak.Layer("mnt_buildings", id="buildings")])`,
  },
  I03: {
    grammar: `// Animate the camera through zoom, pitch, and bearing steps on load
camera: {
  center: [-74.011, 40.7069],
  zoom: 13,
  motion: [
    { type: 'zoom', amount: 1.5, seconds: 2 },
    { type: 'pitch', amount: 55, seconds: 2.5, pan: 150 },
    { type: 'bearing', amount: 90, seconds: 4 },
  ],
}`,
  },
  S01: {
    grammar: `// Map a categorical property ('bezirk') to a categorical color scheme
layerRefs: [
  { dataRef: 'berlin', getFnv: 'bezirk', colorMapInterpolator: 'schemeObservable10', legend: true },
]`,
    python: `# Encode a categorical field with ak.Scale(type="categorical", scheme="observable10")
ak.Layer(berlin).encode(
    color=ak.field("bezirk", ak.Scale(type="categorical", scheme="observable10"))
)`,
  },
  S03: {
    grammar: `// Apply a built-in map style preset ('light', 'dark', 'google', 'apple', 'osm')
map: {
  style: 'dark',
  layerRefs: [{ dataRef: 'venice_surface' }, { dataRef: 'venice_water' }, { dataRef: 'venice_buildings' }],
}`,
    python: `# Select a built-in map style preset on ak.Map
ak.Map(style="dark", layers=[ak.Layer("venice_surface"), ak.Layer("venice_water"), ak.Layer("venice_buildings")])`,
  },
  S04: {
    grammar: `// Control per-layer opacity without reloading data
layerRefs: [
  { dataRef: 'districts', opacity: 0.45 },
  { dataRef: 'salzburg_buildings', opacity: 0.85 },
]`,
    python: `# Chain .style(opacity=...) on any layer
ak.Layer(districts).style(opacity=0.45)
ak.Layer("salzburg_buildings").style(opacity=0.85)`,
  },
  B01: {
    grammar: `// Render a tiled imagery basemap with no vector layers required
map: {
  basemap: { source: 'openStreetMap' },
  camera: { center: [-74.010, 40.707], zoom: 14 },
  layerRefs: [],
}`,
  },
  B02: {
    grammar: `// Place local OSM vector layers over a tiled basemap
map: {
  basemap: { source: 'openStreetMap' },
  layerRefs: [{ dataRef: 'mnt_roads' }, { dataRef: 'mnt_buildings', opacity: 0.85 }],
}`,
    python: `# Combine ak.Basemap("openStreetMap") with vector layers
ak.Map(
    basemap=ak.Basemap("openStreetMap"),
    layers=[ak.Layer("mnt_roads"), ak.Layer("mnt_buildings").style(opacity=0.85)],
)`,
  },
  T04: {
    grammar: `// Drape OSM vector layers over a local GeoTIFF elevation raster
data: [
  { type: 'geotiff', geotiffFileUrl: '/gallery/apps/data/niteroi-elevation.tif', outputTableName: 'dem', coordinateFormat: 'EPSG:4326' },
],
map: {
  terrain: { dataRef: 'dem' },
  camera: { pitch: 30, bearing: 0 },
  layerRefs: [{ dataRef: 'niteroi_surface' }, { dataRef: 'niteroi_buildings' }],
}`,
  },
  P01: {
    grammar: `// Link bar clicks to the matching map layer via top-level links
plot: { id: 'bar1', dataRef: 'neighborhoods', mark: 'bar', axis: ['shape_area', '@transform'], transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } }, events: ['click'] },
links: [{ source: 'bar1', target: 'map1', layer: 'neighborhoods' }],`,
    python: `# Attach a point selection to the bar chart and link it to the map layer
sel = ak.point("bar1")
ak.Histogram(source=neighborhoods, x="shape_area", bins=8, selection=sel)
ak.Link(sel, target="neighborhoods")`,
  },
  P02: {
    grammar: `// Brush a scatterplot and highlight the matching polygons on the map
plot: { id: 'scatter1', dataRef: 'neighborhoods', mark: 'scatter', axis: ['shape_leng', 'shape_area'], events: ['brush'] },
links: [{ source: 'scatter1', target: 'map1', layer: 'neighborhoods' }],`,
    python: `# Attach an interval brush to ak.Scatterplot and link it to the map layer
brush = ak.interval("scatter1")
ak.Scatterplot(source=neighborhoods, x="shape_leng", y="shape_area", selection=brush)
ak.Link(brush, target="neighborhoods")`,
  },
  P03: {
    grammar: `// Brush across histogram bins with events: ['brushX']
plot: { id: 'hist1', dataRef: 'neighborhoods', mark: 'bar', axis: ['shape_area', '@transform'], transform: { preset: 'binning-1d', options: { bins: 10, reducer: 'count' } }, events: ['brushX'] },
links: [{ source: 'hist1', target: 'map1', layer: 'neighborhoods' }],`,
    python: `# Use ak.interval() on ak.Histogram to brush across multiple bins
brush = ak.interval("hist1")
ak.Histogram(source=neighborhoods, x="shape_area", bins=10, selection=brush)
ak.Link(brush, target="neighborhoods")`,
  },
  P04: {
    grammar: `// Bin two numeric attributes into a 2D heat matrix and link cell clicks to the map
plot: { id: 'heat1', dataRef: 'neighborhoods', mark: 'heatmatrix', axis: ['shape_leng', 'shape_area'], color: '@transform', transform: { preset: 'binning-2d', options: { binsX: 10, binsY: 10, reducer: 'count' } }, events: ['click'] },
links: [{ source: 'heat1', target: 'map1', layer: 'neighborhoods' }],`,
    python: `# Build a 2D binned ak.Heatmatrix linked to the map layer
sel = ak.point("heat1")
ak.Heatmatrix(source=neighborhoods, x="shape_leng", y="shape_area", bins_x=10, bins_y=10, reducer="count", selection=sel)
ak.Link(sel, target="neighborhoods")`,
  },
  P05: {
    grammar: `// Sort feature records in a linked attribute table
plot: { id: 'table1', dataRef: 'neighborhoods', mark: 'table', axis: ['ntaname', 'shape_area', 'shape_leng'], transform: { preset: 'sort', options: { column: 'shape_area', direction: 'desc' } }, events: ['click'] },
links: [{ source: 'table1', target: 'map1', layer: 'neighborhoods' }],`,
    python: `# Create a sorted ak.Table linked to the map layer
sel = ak.point("table1")
ak.Table(source=neighborhoods, columns=["ntaname", "shape_area", "shape_leng"], sort={"column": "shape_area", "direction": "desc"}, selection=sel)
ak.Link(sel, target="neighborhoods")`,
  },
  P06: {
    grammar: `// Brush vertical axes in parallel coordinates and highlight matching map features
plot: { id: 'pc1', dataRef: 'neighborhoods', mark: 'parallel-coordinates', axis: ['shape_area', 'shape_leng'], events: ['brushY'] },
links: [{ source: 'pc1', target: 'map1', layer: 'neighborhoods' }],`,
    python: `# Link vertical axis brushes on ak.ParallelCoordinates to the map
brush = ak.interval("pc1")
ak.ParallelCoordinates(source=neighborhoods, columns=["shape_area", "shape_leng"], selection=brush)
ak.Link(brush, target="neighborhoods")`,
  },
  P07: {
    grammar: `// Collect joined event timestamps and bucket them daily with binning-events
{ type: 'join', dataRef: 'neighborhoods', joinDataRef: 'noise', spatialPredicate: 'INTERSECT', groupBy: [{ column: 'key', aggregateFn: 'count' }, { column: 'date', aggregateFn: 'collect' }] },
plot: { id: 'events1', dataRef: 'neighborhoods', mark: 'linechart', axis: ['sjoin.collect.noise', '@transform'], transform: { preset: 'binning-events', options: { timestamp: 'date', resolution: 'day', reducer: 'count' } }, events: ['brushX'] },`,
    python: `# Collect dates in ak.SpatialJoin and plot them daily with ak.EventSeries
ak.SpatialJoin(root=neighborhoods, join=noise, group_by=[ak.count("key"), ak.collect("date")])
ak.EventSeries(source=neighborhoods, events="sjoin.collect.noise", timestamp="date", resolution="day", reducer="count", selection=brush)`,
  },
  P09: {
    grammar: `// Link multiple charts to the same map layer through links[]
plot: [
  { id: 'scatter1', dataRef: 'neighborhoods', mark: 'scatter', axis: ['shape_leng', 'shape_area'], events: ['brush'] },
  { id: 'hist1', dataRef: 'neighborhoods', mark: 'bar', axis: ['shape_area', '@transform'], transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } }, events: ['click'] },
],
links: [
  { source: 'scatter1', target: 'map1', layer: 'neighborhoods' },
  { source: 'hist1', target: 'map1', layer: 'neighborhoods' },
],`,
    python: `# Wire two chart selections to the same target map layer
links = [
    ak.Link(brush, target="neighborhoods"),
    ak.Link(click, target="neighborhoods"),
]`,
  },
  A01: {
    grammar: `// Count noise points intersecting each neighborhood polygon
{ type: 'join', dataRef: 'neighborhoods', joinDataRef: 'noise', spatialPredicate: 'INTERSECT', groupBy: [{ column: 'key', aggregateFn: 'count' }] },
map: { layerRefs: [{ dataRef: 'neighborhoods', getFnv: 'sjoin.count.noise', colorMapInterpolator: 'interpolateReds', legend: true }] },`,
    python: `# Count intersecting points per polygon and color by sjoin.count.noise
ak.SpatialJoin(root=neighborhoods, join=noise, group_by=[ak.count("key")])
ak.Layer(neighborhoods).encode(color=ak.field("sjoin.count.noise", ak.Scale(scheme="reds")))`,
  },
  A02: {
    grammar: `// Chain two spatial joins onto the same target layer
{ type: 'join', dataRef: 'neighborhoods', joinDataRef: 'noise', spatialPredicate: 'INTERSECT', groupBy: [{ column: 'Unique Key', aggregateFn: 'count' }] },
{ type: 'join', dataRef: 'neighborhoods', joinDataRef: 'parking', spatialPredicate: 'INTERSECT', groupBy: [{ column: 'Unique Key', aggregateFn: 'count' }] },`,
    python: `# Pass multiple ak.SpatialJoin transforms targeting the same root source
transforms = [
    ak.SpatialJoin(root=neighborhoods, join=noise, group_by=[ak.count("Unique Key")]),
    ak.SpatialJoin(root=neighborhoods, join=parking, group_by=[ak.count("Unique Key")]),
]`,
  },
  A03: {
    grammar: `// Count noise reports within 200 m of each building using near
{ type: 'join', dataRef: 'mnt_buildings', joinDataRef: 'noise', near: { distance: 200 }, groupBy: [{ column: 'key', aggregateFn: 'count' }] },
map: { layerRefs: [{ dataRef: 'mnt_buildings', getFnv: 'sjoin.count.noise', colorMapInterpolator: 'interpolateReds', legend: true }] },`,
    python: `# Use ak.Near(200) to aggregate points within 200 meters of each building
ak.SpatialJoin(root="mnt_buildings", join=noise, near=ak.Near(200), group_by=[ak.count("key")])`,
  },
  A04: {
    grammar: `// Aggregate points into a smoothed spatial grid raster
{ type: 'heatmap', outputTableName: 'noise_heat', joinDataRef: 'noise', near: { distance: 400 }, grid: { rows: 60, columns: 24 }, groupBy: [{ column: 'key', aggregateFn: 'count' }], smoothingSigma: 1 },
map: { layerRefs: [{ dataRef: 'noise_heat', getFnv: 'band_1', colorMapInterpolator: 'interpolateReds', legend: true }] },`,
    python: `# Build a 60x24 density grid with ak.Heatmap and color band_1
heat = ak.Heatmap(source=noise, output="noise_heat", near=ak.Near(400), grid={"rows": 60, "columns": 24}, group_by=[ak.count("key")])
ak.Layer("noise_heat").encode(color=ak.field("band_1", ak.Scale(scheme="reds")))`,
  },
  A05: {
    grammar: `// Compute per-feature compactness on the GPU with WGSL
compute: [{
  dataRef: 'neighborhoods',
  attributes: { area: 'shape_area', perimeter: 'shape_leng' },
  outputColumnName: 'compactness',
  wgslFunction: 'return (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
}],
map: { layerRefs: [{ dataRef: 'neighborhoods', getFnv: 'compute.compactness', colorMapInterpolator: 'interpolateBlues', legend: true }] },`,
    python: `# Derive properties.compute.compactness on the GPU via ak.Compute.gpgpu
compactness = ak.Compute.gpgpu(
    source=neighborhoods,
    variable_mapping={"area": "shape_area", "perimeter": "shape_leng"},
    result_field="compactness",
    wgsl_body="return (4.0 * 3.1415927 * area) / (perimeter * perimeter);",
)`,
  },
  A06: {
    grammar: `// Estimate sky visibility from road viewpoints occluded by 3D buildings
compute: [{
  type: 'render',
  outputTableName: 'sky',
  layers: [{ id: 'buildings', dataRef: 'mnt_buildings', type: 'buildings' }],
  viewpoints: { dataRef: 'mnt_roads', sampling: { directions: 4 } },
  aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
  tileSize: 64,
}],`,
    python: `# Run a GPU visibility render pass with ak.Compute.render
sky = ak.Compute.render(
    output="sky",
    layers=[{"id": "buildings", "source": "mnt_buildings", "type": "buildings"}],
    viewpoints={"source": "mnt_roads", "sampling": {"directions": 4}},
    aggregation={"type": "classes", "includeBackground": True, "backgroundLayerType": "sky"},
    tile_size=64,
)`,
  },
}

export function gallerySupportedApis(id: string): ApiMode[] {
  const entry = galleryMultiLib[id.toUpperCase()]
  const apis: ApiMode[] = ['js']
  if (entry?.grammar) apis.push('grammar')
  if (entry?.python) apis.push('python')
  return apis
}
