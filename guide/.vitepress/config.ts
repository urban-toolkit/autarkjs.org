import { defineConfig } from 'vitepress'
import { demoApps } from './theme/data/demoApps'
import { GRAMMAR_EXAMPLES, GRAMMAR_EXAMPLE_GROUPS } from './theme/data/grammarExamples'
import { PYAUTARK_EXAMPLES, PYAUTARK_EXAMPLE_GROUPS } from './theme/data/pyautarkExamples'
import { examples as galleryExamples, sections as gallerySections } from '../../gallery/catalog'

const xIcon = '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>'
const blueskyIcon = '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026"/></svg>'

const tutorialChapters = [
    { text: 'Overview', link: '/tutorial/' },
    { text: 'Urban data formats and sources', link: '/tutorial/chapter01' },
    { text: 'Urban data management', link: '/tutorial/chapter02' },
    { text: 'Geographical data visualization', link: '/tutorial/chapter03' },
    { text: 'Abstract data visualization', link: '/tutorial/chapter04' },
    { text: 'GPU computing', link: '/tutorial/chapter05' },
]

const guideSections = [
    {
        text: 'autk-db',
        collapsed: false,
        items: [
            { text: 'Overview', link: '/autk-db/' },
            { text: 'Loading Data', link: '/autk-db/loading-data' },
            { text: 'Analyzing Data', link: '/autk-db/analyzing-data' },
            { text: 'Named Selections', link: '/autk-db/named-selections' },
            { text: 'Retrieving Data', link: '/autk-db/retrieving-data' },
            { text: 'Updating Tables', link: '/autk-db/updating-tables' },
            { text: 'Workspaces', link: '/autk-db/workspaces' },
        ],
    },
    {
        text: 'autk-map',
        collapsed: false,
        items: [
            { text: 'Overview', link: '/autk-map/' },
            { text: 'Layers Data', link: '/autk-map/layers' },
            { text: 'Imagery Data', link: '/autk-map/imagery' },
            { text: 'Terrain Data', link: '/autk-map/terrain' },
            { text: 'Thematic Data', link: '/autk-map/thematic' },
            { text: 'Interactions', link: '/autk-map/interactions' },
            { text: 'Selections', link: '/autk-map/selections' },
            { text: 'Styling', link: '/autk-map/styling' },
        ],
    },
    {
        text: 'autk-compute',
        collapsed: false,
        items: [
            { text: 'Overview', link: '/autk-compute/' },
            { text: 'Property Computation', link: '/autk-compute/computing-properties' },
            { text: 'Render Analysis', link: '/autk-compute/render-analysis' },
            { text: 'Patterns', link: '/autk-compute/patterns' },
        ],
    },
    {
        text: 'autk-plot',
        collapsed: false,
        items: [
            { text: 'Overview', link: '/autk-plot/' },
            { text: 'Chart Types', link: '/autk-plot/chart-types' },
            { text: 'Series and Annotations', link: '/autk-plot/series-and-annotations' },
            { text: 'Transformations', link: '/autk-plot/transformations' },
            { text: 'Interactivity', link: '/autk-plot/interactivity' },
            { text: 'Composing Views', link: '/autk-plot/composing-views' },
            { text: 'Extending', link: '/autk-plot/extending' },
        ],
    },
]

const learnSidebar = [
    { text: 'Getting started', items: [{ text: 'Introduction', link: '/introduction' }] },
    { text: 'User Guide', collapsed: false, items: guideSections.filter((section) => section.text !== 'Getting Started') },
    { text: 'Tutorial', collapsed: true, items: tutorialChapters },
]

const examplesSidebar = [
    {
        text: 'Gallery',
        collapsed: false,
        items: [
            { text: 'Overview', link: '/gallery/' },
            ...gallerySections.map((section) => ({
                text: section.title,
                collapsed: true,
                items: galleryExamples
                    .filter((example) => example.section === section.id)
                    .map((example) => ({
                        text: example.title,
                        link: `/gallery/examples/${example.id.toLowerCase()}`,
                    })),
            })),
        ],
    },
    {
        text: 'Demo Apps',
        collapsed: false,
        items: [
            { text: 'Overview', link: '/demo-apps/' },
            ...demoApps.map(({ title, href }) => ({ text: title, link: href })),
        ],
    },
]

export default defineConfig({
    head: [
        ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
        ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-P6EVSF42L8' }],
        ['script', {}, `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-P6EVSF42L8');`],
    ],

    vite: {
        optimizeDeps: {
            // External Autark 5 modules reach this CommonJS dependency through Turf.
            include: ['@turf/turf', 'fast-deep-equal'],
            exclude: ['@urban-toolkit/autk-db', '@urban-toolkit/autk-grammar', '@duckdb/duckdb-wasm'],
        },
        server: {
            headers: {
                '.wasm': { 'Content-Type': 'application/wasm' },
            },
        },
        plugins: [
            {
                name: 'strip-duckdb-sourcemap-url',
                enforce: 'pre',
                transform(code, id) {
                    if (id.includes('duckdb-browser-eh.worker.js')) {
                        return code.replace(/\/\/# sourceMappingURL=.+$/m, '')
                    }
                },
            },
        ],
    },

    title: 'Autark',
    description: 'Urban visual analytics. All in the browser.',
    base: '/',

    themeConfig: {
        logo: {
            light: '/imgs/logo_small.svg',
            dark: '/imgs/logo_small_dark.svg',
        },

        nav: [
            {
                text: 'Learn',
                items: [
                    { text: 'Getting started', link: '/introduction' },
                    { text: 'User Guide', link: '/autk-db/' },
                    { text: 'Tutorial', link: '/tutorial/' },
                ],
            },
            {
                text: 'Examples',
                activeMatch: '^/(gallery|demo-apps|usecases)/',
                items: [
                    { text: 'Gallery', link: '/gallery/' },
                    { text: 'Demo Apps', link: '/demo-apps/' },
                ],
            },
            {
                text: 'API Reference',
                items: [
                    { text: 'autk-core', link: '/api/autk-core/globals' },
                    { text: 'autk-map', link: '/api/autk-map/globals' },
                    { text: 'autk-db', link: '/api/autk-db/globals' },
                    { text: 'autk-compute', link: '/api/autk-compute/globals' },
                    { text: 'autk-plot', link: '/api/autk-plot/globals' },
                ],
            },
            {
                text: 'Ecosystem',
                activeMatch: '^/(grammar|pyautark)/',
                items: [
                    { text: 'autk-grammar', link: '/grammar/' },
                    { text: 'pyautark', link: '/pyautark/' },
                ],
            },
        ],

        sidebar: {
            '/grammar/': [
                {
                    text: 'autk-grammar',
                    items: [
                        { text: 'Guide', link: '/grammar/' },
                        { text: 'Examples', link: '/grammar/examples/' },
                    ],
                },
                ...GRAMMAR_EXAMPLE_GROUPS.map((group) => ({
                    text: group,
                    collapsed: true,
                    items: GRAMMAR_EXAMPLES
                        .filter((example) => example.group === group)
                        .map((example) => ({ text: example.title, link: `/grammar/examples/${example.slug}` })),
                })),
            ],
            '/pyautark/': [
                {
                    text: 'pyautark',
                    items: [
                        { text: 'Guide', link: '/pyautark/' },
                        { text: 'Examples', link: '/pyautark/examples/' },
                    ],
                },
                ...PYAUTARK_EXAMPLE_GROUPS.map((group) => ({
                    text: group,
                    collapsed: true,
                    items: PYAUTARK_EXAMPLES
                        .filter((example) => example.group === group)
                        .map((example) => ({ text: example.title, link: `/pyautark/examples/${example.slug}` })),
                })),
            ],
            '/api/autk-db/': [{
                text: 'autk-db',
                items: [
                    { text: 'All Exports', link: '/api/autk-db/globals' },
                    {
                        text: 'Classes', items: [
                            { text: 'AutkDb', link: '/api/autk-db/classes/AutkDb' },
                        ]
                    },
                    {
                        text: 'Functions', collapsed: true, items: [
                            { text: 'isBoundingBoxArea', link: '/api/autk-db/functions/isBoundingBoxArea' },
                            { text: 'isRasterTable', link: '/api/autk-db/functions/isRasterTable' },
                            { text: 'isRenderableTable', link: '/api/autk-db/functions/isRenderableTable' },
                            { text: 'isVectorTable', link: '/api/autk-db/functions/isVectorTable' },
                            { text: 'isVectorFeatureCollection', link: '/api/autk-db/functions/isVectorFeatureCollection' },
                            { text: 'regionPredicate', link: '/api/autk-db/functions/regionPredicate' },
                            { text: 'selectionSql', link: '/api/autk-db/functions/selectionSql' },
                        ]
                    },
                    {
                        text: 'Interfaces', collapsed: true, items: [
                            { text: 'AutkDbInitOptions', link: '/api/autk-db/interfaces/AutkDbInitOptions' },
                            { text: 'DuckDbBundle', link: '/api/autk-db/interfaces/DuckDbBundle' },
                            { text: 'DuckDbBundles', link: '/api/autk-db/interfaces/DuckDbBundles' },
                            { text: 'PlaceColumns', link: '/api/autk-db/interfaces/PlaceColumns' },
                            { text: 'SelectionSqlOptions', link: '/api/autk-db/interfaces/SelectionSqlOptions' },
                            { text: 'BaseTable', link: '/api/autk-db/interfaces/BaseTable' },
                            { text: 'BuildHeatmapParams', link: '/api/autk-db/interfaces/BuildHeatmapParams' },
                            { text: 'Column', link: '/api/autk-db/interfaces/Column' },
                            { text: 'CsvLatLngGeometryColumns', link: '/api/autk-db/interfaces/CsvLatLngGeometryColumns' },
                            { text: 'CsvTable', link: '/api/autk-db/interfaces/CsvTable' },
                            { text: 'CsvWktGeometryColumns', link: '/api/autk-db/interfaces/CsvWktGeometryColumns' },
                            { text: 'GeojsonTable', link: '/api/autk-db/interfaces/GeojsonTable' },
                            { text: 'GeotiffTable', link: '/api/autk-db/interfaces/GeotiffTable' },
                            { text: 'GetLayerOptions', link: '/api/autk-db/interfaces/GetLayerOptions' },
                            { text: 'HeatmapGroupBy', link: '/api/autk-db/interfaces/HeatmapGroupBy' },
                            { text: 'JsonLatLngGeometryColumns', link: '/api/autk-db/interfaces/JsonLatLngGeometryColumns' },
                            { text: 'JsonTable', link: '/api/autk-db/interfaces/JsonTable' },
                            { text: 'JsonWktGeometryColumns', link: '/api/autk-db/interfaces/JsonWktGeometryColumns' },
                            { text: 'LayerLoadTimings', link: '/api/autk-db/interfaces/LayerLoadTimings' },
                            { text: 'LoadCsvParams', link: '/api/autk-db/interfaces/LoadCsvParams' },
                            { text: 'LoadGeojsonParams', link: '/api/autk-db/interfaces/LoadGeojsonParams' },
                            { text: 'LoadGeoTiffParams', link: '/api/autk-db/interfaces/LoadGeoTiffParams' },
                            { text: 'LoadJsonParams', link: '/api/autk-db/interfaces/LoadJsonParams' },
                            { text: 'NearConfig', link: '/api/autk-db/interfaces/NearConfig' },
                            { text: 'OsmLayerTable', link: '/api/autk-db/interfaces/OsmLayerTable' },
                            { text: 'OsmLoadTimings', link: '/api/autk-db/interfaces/OsmLoadTimings' },
                            { text: 'OsmTable', link: '/api/autk-db/interfaces/OsmTable' },
                            { text: 'RasterBandMetadata', link: '/api/autk-db/interfaces/RasterBandMetadata' },
                            { text: 'RawQueryParams', link: '/api/autk-db/interfaces/RawQueryParams' },
                            { text: 'SpatialQueryParams', link: '/api/autk-db/interfaces/SpatialQueryParams' },
                            { text: 'UpdateTableParams', link: '/api/autk-db/interfaces/UpdateTableParams' },
                            { text: 'UserTable', link: '/api/autk-db/interfaces/UserTable' },
                            { text: 'WorkspaceConfiguration', link: '/api/autk-db/interfaces/WorkspaceConfiguration' },
                        ]
                    },
                    {
                        text: 'Type Aliases', collapsed: true, items: [
                            { text: 'AggregateFunction', link: '/api/autk-db/type-aliases/AggregateFunction' },
                            { text: 'CategoricalRgbPalette', link: '/api/autk-db/type-aliases/CategoricalRgbPalette' },
                            { text: 'TableLayout', link: '/api/autk-db/type-aliases/TableLayout' },
                            { text: 'CsvDefaultLatLngGeometryColumns', link: '/api/autk-db/type-aliases/CsvDefaultLatLngGeometryColumns' },
                            { text: 'CsvGeometryColumns', link: '/api/autk-db/type-aliases/CsvGeometryColumns' },
                            { text: 'CsvGeometryLayerType', link: '/api/autk-db/type-aliases/CsvGeometryLayerType' },
                            { text: 'GetTableOutput', link: '/api/autk-db/type-aliases/GetTableOutput' },
                            { text: 'HeatmapAggregateFunction', link: '/api/autk-db/type-aliases/HeatmapAggregateFunction' },
                            { text: 'JsonDefaultLatLngGeometryColumns', link: '/api/autk-db/type-aliases/JsonDefaultLatLngGeometryColumns' },
                            { text: 'JsonGeometryColumns', link: '/api/autk-db/type-aliases/JsonGeometryColumns' },
                            { text: 'JsonGeometryLayerType', link: '/api/autk-db/type-aliases/JsonGeometryLayerType' },
                            { text: 'LoadOsmParams', link: '/api/autk-db/type-aliases/LoadOsmParams' },
                            { text: 'LoadingPhase', link: '/api/autk-db/type-aliases/LoadingPhase' },
                            { text: 'OnLoadingProgress', link: '/api/autk-db/type-aliases/OnLoadingProgress' },
                            { text: 'OsmBoundingBoxArea', link: '/api/autk-db/type-aliases/OsmBoundingBoxArea' },
                            { text: 'OsmNamedArea', link: '/api/autk-db/type-aliases/OsmNamedArea' },
                            { text: 'OsmQueryArea', link: '/api/autk-db/type-aliases/OsmQueryArea' },
                            { text: 'OsmTagFilter', link: '/api/autk-db/type-aliases/OsmTagFilter' },
                            { text: 'OsmTagSet', link: '/api/autk-db/type-aliases/OsmTagSet' },
                            { text: 'RawQueryOutput', link: '/api/autk-db/type-aliases/RawQueryOutput' },
                            { text: 'Table', link: '/api/autk-db/type-aliases/Table' },
                            { text: 'TableSource', link: '/api/autk-db/type-aliases/TableSource' },
                            { text: 'UpdateStrategy', link: '/api/autk-db/type-aliases/UpdateStrategy' },
                        ]
                    },
                    {
                        text: 'Variables', collapsed: true, items: [
                            { text: 'DEFAULT_SOURCE_CRS', link: '/api/autk-db/variables/DEFAULT_SOURCE_CRS' },
                            { text: 'DEFAULT_WORKSPACE_CRS', link: '/api/autk-db/variables/DEFAULT_WORKSPACE_CRS' },
                            { text: 'DEFAULT_WORKSPACE_NAME', link: '/api/autk-db/variables/DEFAULT_WORKSPACE_NAME' },
                            { text: 'DEFAULT_WORKSPACE_PRECISION_GRID', link: '/api/autk-db/variables/DEFAULT_WORKSPACE_PRECISION_GRID' },
                            { text: 'EXCLUDED_BUILDING_VALUES', link: '/api/autk-db/variables/EXCLUDED_BUILDING_VALUES' },
                            { text: 'EXCLUDED_ROADS_VALUES', link: '/api/autk-db/variables/EXCLUDED_ROADS_VALUES' },
                            { text: 'PARKS_LANDUSE_VALUES', link: '/api/autk-db/variables/PARKS_LANDUSE_VALUES' },
                            { text: 'PARKS_LEISURE_VALUES', link: '/api/autk-db/variables/PARKS_LEISURE_VALUES' },
                            { text: 'PARKS_NATURAL_VALUES', link: '/api/autk-db/variables/PARKS_NATURAL_VALUES' },
                            { text: 'WATER_FEATURE_VALUES', link: '/api/autk-db/variables/WATER_FEATURE_VALUES' },
                            { text: 'WATER_NATURAL_VALUES', link: '/api/autk-db/variables/WATER_NATURAL_VALUES' },
                        ]
                    },
                ],
            }],

            '/api/autk-core/': [{
                text: 'autk-core',
                items: [
                    { text: 'All Exports', link: '/api/autk-core/globals' },
                    {
                        text: 'Classes', collapsed: false, items: [
                            { text: 'Camera', link: '/api/autk-core/classes/Camera' },
                            { text: 'CameraMotion', link: '/api/autk-core/classes/CameraMotion' },
                            { text: 'ColorMap', link: '/api/autk-core/classes/ColorMap' },
                            { text: 'EventEmitter', link: '/api/autk-core/classes/EventEmitter' },
                            { text: 'NamedSelection', link: '/api/autk-core/classes/NamedSelection' },
                            { text: 'PolylineBuilder', link: '/api/autk-core/classes/PolylineBuilder' },
                            { text: 'TriangulatorBuildingWithWindows', link: '/api/autk-core/classes/TriangulatorBuildingWithWindows' },
                            { text: 'TriangulatorBuildings', link: '/api/autk-core/classes/TriangulatorBuildings' },
                            { text: 'TriangulatorPoints', link: '/api/autk-core/classes/TriangulatorPoints' },
                            { text: 'TriangulatorPolygons', link: '/api/autk-core/classes/TriangulatorPolygons' },
                            { text: 'TriangulatorPolylines', link: '/api/autk-core/classes/TriangulatorPolylines' },
                            { text: 'TriangulatorRaster', link: '/api/autk-core/classes/TriangulatorRaster' },
                        ]
                    },
                    {
                        text: 'Enumerations', collapsed: true, items: [
                            { text: 'ColorMapDomainStrategy', link: '/api/autk-core/enumerations/ColorMapDomainStrategy' },
                            { text: 'ColorMapInterpolator', link: '/api/autk-core/enumerations/ColorMapInterpolator' },
                            { text: 'SelectionEvent', link: '/api/autk-core/enumerations/SelectionEvent' },
                        ]
                    },
                    {
                        text: 'Functions', collapsed: true, items: [
                            { text: 'buildTransferContext', link: '/api/autk-core/functions/buildTransferContext' },
                            { text: 'computeAlphaByte', link: '/api/autk-core/functions/computeAlphaByte' },
                            { text: 'computeBoundingBox', link: '/api/autk-core/functions/computeBoundingBox' },
                            { text: 'computeGeometryCentroid', link: '/api/autk-core/functions/computeGeometryCentroid' },
                            { text: 'computeIntersectingClusterIds', link: '/api/autk-core/functions/computeIntersectingClusterIds' },
                            { text: 'computeOrigin', link: '/api/autk-core/functions/computeOrigin' },
                            { text: 'heightfieldFromRaster', link: '/api/autk-core/functions/heightfieldFromRaster' },
                            { text: 'isFeatureCollection', link: '/api/autk-core/functions/isFeatureCollection' },
                            { text: 'isLayerType', link: '/api/autk-core/functions/isLayerType' },
                            { text: 'isNumericLike', link: '/api/autk-core/functions/isNumericLike' },
                            { text: 'mapGeometryTypeToLayerType', link: '/api/autk-core/functions/mapGeometryTypeToLayerType' },
                            { text: 'normalizeBuildingFeature', link: '/api/autk-core/functions/normalizeBuildingFeature' },
                            { text: 'offsetPolyline', link: '/api/autk-core/functions/offsetPolyline' },
                            { text: 'valueAtPath', link: '/api/autk-core/functions/valueAtPath' },
                            { text: 'placeKey', link: '/api/autk-core/functions/placeKey' },
                            { text: 'pointInGeometry', link: '/api/autk-core/functions/pointInGeometry' },
                            { text: 'pointInRing', link: '/api/autk-core/functions/pointInRing' },
                            { text: 'ringKey', link: '/api/autk-core/functions/ringKey' },
                            { text: 'samePlace', link: '/api/autk-core/functions/samePlace' },
                        ]
                    },
                    {
                        text: 'Interfaces', collapsed: true, items: [
                            { text: 'BoundingBox', link: '/api/autk-core/interfaces/BoundingBox' },
                            { text: 'BuildingPartProperties', link: '/api/autk-core/interfaces/BuildingPartProperties' },
                            { text: 'BuildingWindowLayoutEntry', link: '/api/autk-core/interfaces/BuildingWindowLayoutEntry' },
                            { text: 'BuildingWindowLayoutResult', link: '/api/autk-core/interfaces/BuildingWindowLayoutResult' },
                            { text: 'CameraData', link: '/api/autk-core/interfaces/CameraData' },
                            { text: 'Heightfield', link: '/api/autk-core/interfaces/Heightfield' },
                            { text: 'Flow', link: '/api/autk-core/interfaces/Flow' },
                            { text: 'NamedSelectionEvents', link: '/api/autk-core/interfaces/NamedSelectionEvents' },
                            { text: 'LayerBorder', link: '/api/autk-core/interfaces/LayerBorder' },
                            { text: 'LayerBorderComponent', link: '/api/autk-core/interfaces/LayerBorderComponent' },
                            { text: 'LayerComponent', link: '/api/autk-core/interfaces/LayerComponent' },
                            { text: 'LayerGeometry', link: '/api/autk-core/interfaces/LayerGeometry' },
                            { text: 'PointInstancesData', link: '/api/autk-core/interfaces/PointInstancesData' },
                            { text: 'PolylineData', link: '/api/autk-core/interfaces/PolylineData' },
                            { text: 'SelectionData', link: '/api/autk-core/interfaces/SelectionData' },
                            { text: 'TransferContext', link: '/api/autk-core/interfaces/TransferContext' },
                            { text: 'TransferFunction', link: '/api/autk-core/interfaces/TransferFunction' },
                            { text: 'ViewProjectionParams', link: '/api/autk-core/interfaces/ViewProjectionParams' },
                        ]
                    },
                    {
                        text: 'Type Aliases', collapsed: true, items: [
                            { text: 'CategoricalDomain', link: '/api/autk-core/type-aliases/CategoricalDomain' },
                            { text: 'ColorScale', link: '/api/autk-core/type-aliases/ColorScale' },
                            { text: 'LonLat', link: '/api/autk-core/type-aliases/LonLat' },
                            { text: 'Place', link: '/api/autk-core/type-aliases/Place' },
                            { text: 'Ring', link: '/api/autk-core/type-aliases/Ring' },
                            { text: 'SamplingDomain', link: '/api/autk-core/type-aliases/SamplingDomain' },
                            { text: 'ColorHEX', link: '/api/autk-core/type-aliases/ColorHEX' },
                            { text: 'ColorMapConfig', link: '/api/autk-core/type-aliases/ColorMapConfig' },
                            { text: 'ColorMapDomainSpec', link: '/api/autk-core/type-aliases/ColorMapDomainSpec' },
                            { text: 'ColorRGB', link: '/api/autk-core/type-aliases/ColorRGB' },
                            { text: 'ColorTEX', link: '/api/autk-core/type-aliases/ColorTEX' },
                            { text: 'DivergingDomain', link: '/api/autk-core/type-aliases/DivergingDomain' },
                            { text: 'EventListener', link: '/api/autk-core/type-aliases/EventListener' },
                            { text: 'LayerType', link: '/api/autk-core/type-aliases/LayerType' },
                            { text: 'RequiredTransferFunction', link: '/api/autk-core/type-aliases/RequiredTransferFunction' },
                            { text: 'ResolvedDomain', link: '/api/autk-core/type-aliases/ResolvedDomain' },
                            { text: 'SequentialDomain', link: '/api/autk-core/type-aliases/SequentialDomain' },
                            { text: 'TypedArray', link: '/api/autk-core/type-aliases/TypedArray' },
                            { text: 'TypedArrayConstructor', link: '/api/autk-core/type-aliases/TypedArrayConstructor' },
                        ]
                    },
                    {
                        text: 'Variables', collapsed: true, items: [
                            { text: 'DEFAULT_COLORMAP_RESOLUTION', link: '/api/autk-core/variables/DEFAULT_COLORMAP_RESOLUTION' },
                            { text: 'DEFAULT_WORKSPACE_CRS', link: '/api/autk-core/variables/DEFAULT_WORKSPACE_CRS' },
                            { text: 'DEFAULT_TRANSFER_FUNCTION', link: '/api/autk-core/variables/DEFAULT_TRANSFER_FUNCTION' },
                            { text: 'LAYER_TYPE_VALUES', link: '/api/autk-core/variables/LAYER_TYPE_VALUES' },
                            { text: 'OSM_BASE_LAYER_ORDER', link: '/api/autk-core/variables/OSM_BASE_LAYER_ORDER' },
                        ]
                    },
                ],
            }],

            '/api/autk-map/': [{
                text: 'autk-map',
                items: [
                    { text: 'All Exports', link: '/api/autk-map/globals' },
                    {
                        text: 'Classes', collapsed: false, items: [
                            { text: 'AutkMap', link: '/api/autk-map/classes/AutkMap' },
                            { text: 'AutkMapUi', link: '/api/autk-map/classes/AutkMapUi' },
                            { text: 'Layer', link: '/api/autk-map/classes/Layer' },
                            { text: 'LayerManager', link: '/api/autk-map/classes/LayerManager' },
                            { text: 'MapStyle', link: '/api/autk-map/classes/MapStyle' },
                            { text: 'Renderer', link: '/api/autk-map/classes/Renderer' },
                            { text: 'RegionDrawer', link: '/api/autk-map/classes/RegionDrawer' },
                            { text: 'SelectionOverlay', link: '/api/autk-map/classes/SelectionOverlay' },
                            { text: 'TileLayer', link: '/api/autk-map/classes/TileLayer' },
                        ]
                    },
                    {
                        text: 'Enumerations', collapsed: true, items: [
                            { text: 'MapEvent', link: '/api/autk-map/enumerations/MapEvent' },
                            { text: 'MouseStatus', link: '/api/autk-map/enumerations/MouseStatus' },
                            { text: 'RegionDrawerEvent', link: '/api/autk-map/enumerations/RegionDrawerEvent' },
                        ]
                    },
                    {
                        text: 'Interfaces', collapsed: true, items: [
                            { text: 'FitBoundsOptions', link: '/api/autk-map/interfaces/FitBoundsOptions' },
                            { text: 'LayerColormap', link: '/api/autk-map/interfaces/LayerColormap' },
                            { text: 'LayerData', link: '/api/autk-map/interfaces/LayerData' },
                            { text: 'LayerInfo', link: '/api/autk-map/interfaces/LayerInfo' },
                            { text: 'LayerRenderInfo', link: '/api/autk-map/interfaces/LayerRenderInfo' },
                            { text: 'LayerThematic', link: '/api/autk-map/interfaces/LayerThematic' },
                            { text: 'LoadCollectionConfig', link: '/api/autk-map/interfaces/LoadCollectionConfig' },
                            { text: 'LoadCollectionParams', link: '/api/autk-map/interfaces/LoadCollectionParams' },
                            { text: 'LoadMeshParams', link: '/api/autk-map/interfaces/LoadMeshParams' },
                            { text: 'MapDrawOptions', link: '/api/autk-map/interfaces/MapDrawOptions' },
                            { text: 'MapEventData', link: '/api/autk-map/interfaces/MapEventData' },
                            { text: 'MapStyleShape', link: '/api/autk-map/interfaces/MapStyleShape' },
                            { text: 'TerrainDebugOptions', link: '/api/autk-map/interfaces/TerrainDebugOptions' },
                            { text: 'MapEventRecord', link: '/api/autk-map/interfaces/MapEventRecord' },
                            { text: 'MapUiConfig', link: '/api/autk-map/interfaces/MapUiConfig' },
                            { text: 'NamedSelectionEventData', link: '/api/autk-map/interfaces/NamedSelectionEventData' },
                            { text: 'RegionDrawerEvents', link: '/api/autk-map/interfaces/RegionDrawerEvents' },
                            { text: 'RegionDrawerOptions', link: '/api/autk-map/interfaces/RegionDrawerOptions' },
                            { text: 'TerrainImageryDetail', link: '/api/autk-map/interfaces/TerrainImageryDetail' },
                            { text: 'TileLayerOptions', link: '/api/autk-map/interfaces/TileLayerOptions' },
                            { text: 'TileSelectionOptions', link: '/api/autk-map/interfaces/TileSelectionOptions' },
                            { text: 'TileStoreStats', link: '/api/autk-map/interfaces/TileStoreStats' },
                            { text: 'UpdateColorMapParams', link: '/api/autk-map/interfaces/UpdateColorMapParams' },
                            { text: 'UpdateRasterParams', link: '/api/autk-map/interfaces/UpdateRasterParams' },
                            { text: 'UpdateRenderInfoParams', link: '/api/autk-map/interfaces/UpdateRenderInfoParams' },
                            { text: 'UpdateThematicParams', link: '/api/autk-map/interfaces/UpdateThematicParams' },
                        ]
                    },
                    {
                        text: 'Variables', collapsed: true, items: [
                            { text: 'DEFAULT_LINE_WIDTH', link: '/api/autk-map/variables/DEFAULT_LINE_WIDTH' },
                            { text: 'DEFAULT_POINT_SIZE', link: '/api/autk-map/variables/DEFAULT_POINT_SIZE' },
                            { text: 'TILE_SOURCES', link: '/api/autk-map/variables/TILE_SOURCES' },
                            { text: 'TERRAIN_TILE_SOURCES', link: '/api/autk-map/variables/TERRAIN_TILE_SOURCES' },
                        ]
                    },
                    {
                        text: 'Type Aliases', collapsed: true, items: [
                            { text: 'DrawTool', link: '/api/autk-map/type-aliases/DrawTool' },
                            { text: 'SelectionTool', link: '/api/autk-map/type-aliases/SelectionTool' },
                            { text: 'MapStylePresetId', link: '/api/autk-map/type-aliases/MapStylePresetId' },
                        ]
                    },
                ],
            }],

            '/api/autk-plot/': [{
                text: 'autk-plot',
                items: [
                    { text: 'All Exports', link: '/api/autk-plot/globals' },
                    {
                        text: 'Classes', items: [
                            { text: 'AutkPlot', link: '/api/autk-plot/classes/AutkPlot' },
                            { text: 'PlotBaseData', link: '/api/autk-plot/classes/PlotBaseData' },
                            { text: 'PlotBaseInteractive', link: '/api/autk-plot/classes/PlotBaseInteractive' },
                            { text: 'PlotStyle', link: '/api/autk-plot/classes/PlotStyle' },
                        ]
                    },
                    {
                        text: 'Enumerations', collapsed: true, items: [
                            { text: 'PlotEvent', link: '/api/autk-plot/enumerations/PlotEvent' },
                        ]
                    },
                    {
                        text: 'Functions', collapsed: true, items: [
                            { text: 'reduceBuckets', link: '/api/autk-plot/functions/reduceBuckets' },
                            { text: 'run', link: '/api/autk-plot/functions/run' },
                        ]
                    },
                    {
                        text: 'Type Aliases', collapsed: true, items: [
                            { text: 'AnnotationCoordinate', link: '/api/autk-plot/type-aliases/AnnotationCoordinate' },
                            { text: 'AnnotationStatistic', link: '/api/autk-plot/type-aliases/AnnotationStatistic' },
                            { text: 'AxisTickOptions', link: '/api/autk-plot/type-aliases/AxisTickOptions' },
                            { text: 'Interval', link: '/api/autk-plot/type-aliases/Interval' },
                            { text: 'OnAxis', link: '/api/autk-plot/type-aliases/OnAxis' },
                            { text: 'ReduceBucketsOptions', link: '/api/autk-plot/type-aliases/ReduceBucketsOptions' },
                            { text: 'ResolvePlotDomain', link: '/api/autk-plot/type-aliases/ResolvePlotDomain' },
                            { text: 'ScaleChannel', link: '/api/autk-plot/type-aliases/ScaleChannel' },
                            { text: 'SelectionShares', link: '/api/autk-plot/type-aliases/SelectionShares' },
                            { text: 'SeriesShare', link: '/api/autk-plot/type-aliases/SeriesShare' },
                            { text: 'AutkDatum', link: '/api/autk-plot/type-aliases/AutkDatum' },
                            { text: 'Binning1dBinRow', link: '/api/autk-plot/type-aliases/Binning1dBinRow' },
                            { text: 'Binning1dTransformConfig', link: '/api/autk-plot/type-aliases/Binning1dTransformConfig' },
                            { text: 'Binning2dCellRow', link: '/api/autk-plot/type-aliases/Binning2dCellRow' },
                            { text: 'Binning2dTransformConfig', link: '/api/autk-plot/type-aliases/Binning2dTransformConfig' },
                            { text: 'BinningEventsBucketRow', link: '/api/autk-plot/type-aliases/BinningEventsBucketRow' },
                            { text: 'BinningEventsTransformConfig', link: '/api/autk-plot/type-aliases/BinningEventsTransformConfig' },
                            { text: 'ExecutedBinning1dTransform', link: '/api/autk-plot/type-aliases/ExecutedBinning1dTransform' },
                            { text: 'ExecutedBinning2dTransform', link: '/api/autk-plot/type-aliases/ExecutedBinning2dTransform' },
                            { text: 'ExecutedBinningEventsTransform', link: '/api/autk-plot/type-aliases/ExecutedBinningEventsTransform' },
                            { text: 'ExecutedPlotTransform', link: '/api/autk-plot/type-aliases/ExecutedPlotTransform' },
                            { text: 'ExecutedReduceSeriesTransform', link: '/api/autk-plot/type-aliases/ExecutedReduceSeriesTransform' },
                            { text: 'ExecutedSortTransform', link: '/api/autk-plot/type-aliases/ExecutedSortTransform' },
                            { text: 'FeatureShare', link: '/api/autk-plot/type-aliases/FeatureShare' },
                            { text: 'NumericPlotDomain', link: '/api/autk-plot/type-aliases/NumericPlotDomain' },
                            { text: 'PlotAnnotation', link: '/api/autk-plot/type-aliases/PlotAnnotation' },
                            { text: 'PlotAnnotationAxis', link: '/api/autk-plot/type-aliases/PlotAnnotationAxis' },
                            { text: 'PlotAnnotationObservation', link: '/api/autk-plot/type-aliases/PlotAnnotationObservation' },
                            { text: 'PlotAnnotationObservations', link: '/api/autk-plot/type-aliases/PlotAnnotationObservations' },
                            { text: 'PlotAnnotationSeriesPoint', link: '/api/autk-plot/type-aliases/PlotAnnotationSeriesPoint' },
                            { text: 'PlotConfig', link: '/api/autk-plot/type-aliases/PlotConfig' },
                            { text: 'PlotEventData', link: '/api/autk-plot/type-aliases/PlotEventData' },
                            { text: 'PlotEventRecord', link: '/api/autk-plot/type-aliases/PlotEventRecord' },
                            { text: 'PlotMargins', link: '/api/autk-plot/type-aliases/PlotMargins' },
                            { text: 'PlotScaleDomain', link: '/api/autk-plot/type-aliases/PlotScaleDomain' },
                            { text: 'PlotSeriesGroup', link: '/api/autk-plot/type-aliases/PlotSeriesGroup' },
                            { text: 'PlotTransformConfig', link: '/api/autk-plot/type-aliases/PlotTransformConfig' },
                            { text: 'PlotType', link: '/api/autk-plot/type-aliases/PlotType' },
                            { text: 'ReduceSeriesBucketRow', link: '/api/autk-plot/type-aliases/ReduceSeriesBucketRow' },
                            { text: 'ReduceSeriesTransformConfig', link: '/api/autk-plot/type-aliases/ReduceSeriesTransformConfig' },
                            { text: 'ReducedBucket', link: '/api/autk-plot/type-aliases/ReducedBucket' },
                            { text: 'ResolvedPlotTransform', link: '/api/autk-plot/type-aliases/ResolvedPlotTransform' },
                            { text: 'Row', link: '/api/autk-plot/type-aliases/Row' },
                            { text: 'SelectionShares', link: '/api/autk-plot/type-aliases/SelectionShares' },
                            { text: 'SeriesShare', link: '/api/autk-plot/type-aliases/SeriesShare' },
                            { text: 'SortTransformConfig', link: '/api/autk-plot/type-aliases/SortTransformConfig' },
                            { text: 'TransformReducer', link: '/api/autk-plot/type-aliases/TransformReducer' },
                            { text: 'TransformResolution', link: '/api/autk-plot/type-aliases/TransformResolution' },
                            { text: 'UnifiedPlotConfig', link: '/api/autk-plot/type-aliases/UnifiedPlotConfig' },
                        ]
                    },
                ],
            }],

            '/api/autk-compute/': [{
                text: 'autk-compute',
                items: [
                    { text: 'All Exports', link: '/api/autk-compute/globals' },
                    {
                        text: 'Classes', items: [
                            { text: 'AutkComputeEngine', link: '/api/autk-compute/classes/AutkComputeEngine' },
                            { text: 'ComputeGpgpu', link: '/api/autk-compute/classes/ComputeGpgpu' },
                            { text: 'ComputeRender', link: '/api/autk-compute/classes/ComputeRender' },
                            { text: 'GpuPipeline', link: '/api/autk-compute/classes/GpuPipeline' },
                        ]
                    },
                    {
                        text: 'Interfaces', collapsed: true, items: [
                            { text: 'CameraSample', link: '/api/autk-compute/interfaces/CameraSample' },
                            { text: 'ViewOrigin', link: '/api/autk-compute/interfaces/ViewOrigin' },
                            { text: 'GpgpuPipelineParams', link: '/api/autk-compute/interfaces/GpgpuPipelineParams' },
                            { text: 'RenderCameraOptions', link: '/api/autk-compute/interfaces/RenderCameraOptions' },
                            { text: 'RenderLayer', link: '/api/autk-compute/interfaces/RenderLayer' },
                            { text: 'RenderPipelineParams', link: '/api/autk-compute/interfaces/RenderPipelineParams' },
                            { text: 'RenderViewSampling', link: '/api/autk-compute/interfaces/RenderViewSampling' },
                            { text: 'RenderViewpoints', link: '/api/autk-compute/interfaces/RenderViewpoints' },
                        ]
                    },
                    {
                        text: 'Type Aliases', collapsed: true, items: [
                            { text: 'RenderAggregation', link: '/api/autk-compute/type-aliases/RenderAggregation' },
                            { text: 'RenderViewpointStrategy', link: '/api/autk-compute/type-aliases/RenderViewpointStrategy' },
                        ]
                    },
                    {
                        text: 'Functions', collapsed: true, items: [
                            { text: 'buildCameraMatrices', link: '/api/autk-compute/functions/buildCameraMatrices' },
                            { text: 'expandCameraSamples', link: '/api/autk-compute/functions/expandCameraSamples' },
                            { text: 'generateViewOrigins', link: '/api/autk-compute/functions/generateViewOrigins' },
                        ]
                    },
                ],
            }],

            // Every page under Learn uses one sidebar.
            '/': learnSidebar,

            // The whole Learn area shares one sidebar.
            '/tutorial/': learnSidebar,

            '/gallery/': examplesSidebar,
            '/demo-apps/': examplesSidebar,
        },

        socialLinks: [
            { icon: 'github', link: 'https://github.com/urban-toolkit/autark/', ariaLabel: 'GitHub' },
            { icon: { svg: xIcon }, link: 'https://x.com/autarkjs', ariaLabel: 'X' },
            { icon: { svg: blueskyIcon }, link: 'https://bsky.app/profile/autarkjs.bsky.social', ariaLabel: 'Bluesky' },
        ],

        footer: {
            message: 'Released under the MIT License.',
            copyright: '2026 Autark',
        },

        search: {
            provider: 'local',
        },
    },
})