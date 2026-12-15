---
title: pyautark
---

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.package-page table th:first-child,
.package-page table td:first-child {
  width: 30%;
}
</style>

<div class="package-page">

<h1 id="pyautark" class="package-title">pyautark <a class="pkg-badge" href="https://pypi.org/project/pyautark/"><img alt="pyautark PyPI version" src="https://img.shields.io/pypi/v/pyautark?label=&color=3b82f6&logo=pypi&logoColor=white&labelColor=111827"></a></h1>

`pyautark` is the declarative Python API for **Autark**. You describe data sources, spatial joins, GPU computations, maps, and linked plots with Python objects; `pyautark` serializes them into an **UrbanSpec** — the exact JSON specification of [`autk-grammar`](/grammar/) — and runs it in a bundled browser runtime inside **Jupyter**, a standalone **HTML file**, or a **native desktop window**.

**Key capabilities:**

- **One specification, one engine:** every `ak.Spec` serializes to a standard UrbanSpec (`spec.to_dict()`), runs with `AutkGrammar` in WebGPU + DuckDB-WASM, and validates against the packaged JSON Schema (`spec.validate()`).
- **Load urban data from files, URLs, or Python objects:** OpenStreetMap (Overpass API or `.osm.pbf`), GeoJSON, CSV, JSON (lat/lon or WKT), GeoTIFF rasters, plus direct `pandas` (`GeoJSON.from_dataframe()`) and `GeoPandas` (`GeoJSON.from_geopandas()`) helpers.
- **Spatial operations and GPU compute:** `SpatialJoin`, `Heatmap`, `Compute.gpgpu` (WGSL per-feature shaders), and `Compute.render` (sky exposure and visibility passes).
- **Interactive 2D/3D maps and linked plots:** `Map`, `Layer`, `Camera`, `Basemap`, categorical/sequential/diverging scales, and 8 plot builders (`Histogram`, `Barchart`, `Scatterplot`, `Table`, `ParallelCoordinates`, `Heatmatrix`, `EventSeries`, `Timeseries`) wired with `Link`.
- **Two-way Python reactivity in Jupyter:** observe brushed plot selections (`w.selections`), double-click map picks (`w.pick` / `w.picked`), dynamic feature hiding (`w.hidden`), and hover tooltips (`w.feature_tooltip`) directly from Python without rebuilding the map.

The source code is on [GitHub](https://github.com/urban-toolkit/pyautark). If you are new to `pyautark`, you can also work through the [pyautark tutorial](https://github.com/ctsilva/pyautark-tutorial) notebooks (formats, data, maps, plots, and GPU computing).

## Package installation

`pyautark` is published on [PyPI](https://pypi.org/project/pyautark/). It requires **Python 3.10 or later** and has no required dependencies:

```bash
pip install pyautark
pip install "pyautark[widget]"      # Jupyter widget (anywidget, zero local server)
pip install "pyautark[validation]"  # Validate specs against the UrbanSpec JSON Schema
pip install "pyautark[desktop]"     # Native desktop window (pywebview)
```

## Preview examples

The embedded playgrounds use pyautark 0.2.0 and grammar 5.7.0. Examples marked
**preview** require [pyautark PR #11](https://github.com/urban-toolkit/pyautark/pull/11)
with the adapter from [grammar PR #53](https://github.com/urban-toolkit/autk-grammar/pull/53).
To try them in Jupyter, install the pinned build in a separate environment and restart the kernel.

```sh
python -m pip install "pyautark[widget,validation] @ git+https://github.com/urban-toolkit/pyautark.git@9261e2052e88743be2fe176fb385e203a43da1b5#subdirectory=python"
```

For a guided introduction, try the [six preview notebooks](https://github.com/ctsilva/pyautark-tutorial/tree/preview/grammar-parity) using this same build.

### Query a named workspace

Which station recorded the most trips? Correct one reading before ranking the stations.
The query, update and table all use the same workspace. The result should put East first with 18 trips.

```python
import pyautark as ak

stations = ak.JSON("stations", workspace="nyc", values=[
    {"station": "West", "trips": 12}, {"station": "East", "trips": 8},
])
correction = ak.Update(stations, "update", id_column="station", workspace="nyc",
                       rows=[{"station": "East", "trips": 18}])
ranking = ak.Sql("ranking", "SELECT station, trips FROM stations ORDER BY trips DESC",
                 workspace="nyc")
spec = ak.Spec(
    workspaces=[ak.Workspace("EPSG:3395", 0.01, name="nyc")],
    data=[stations], transforms=[correction, ranking],
    views=[ak.Table("ranking", columns=["station", "trips"], workspace="nyc", height=200)],
)
spec.validate()
spec.widget(height="240px")
```

### Link two plots directly

Brush the scatterplot to filter the histogram. Both plots use the same rows.
The line shows the linear fit across visits and spending.

```python
import pyautark as ak

sales = ak.JSON("sales", values=[
    {"visits": n, "amount": a}
    for n, a in enumerate([3, 9, 7, 18, 13, 24, 21, 32, 36, 29], start=1)
])
brush = ak.interval("visits")
points = ak.Scatterplot(sales, "visits", "amount", selection=brush,
                        scales={"x": [0, 11], "y": [0, 40]}, height=300,
                        annotations=[{"id": "fit", "type": "line", "fit": "linear"}])
amounts = ak.Histogram(sales, x="amount", bins=5, name="amounts", height=250)
spec = ak.Spec(data=[sales], views=[points, amounts],
               links=[ak.Link(brush, amounts, action="filter")])
spec.validate()
spec.widget()
```

The preview also changes camera zoom to match `AutkMap.setView`. Check existing zoom
values when migrating. For a flat map that should frame its layers, try `ak.Camera(fit_bounds=True)`.

## Quick start

Build a spec with Python objects, then display it in a Jupyter notebook (`spec.widget()`), open a native window (`spec.window()`), or export standalone HTML (`spec.save_html()`):

```python
import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)

brush = ak.interval("area_brush")

spec = ak.Spec(
    metadata=ak.Metadata(title="Neighborhood area and perimeter"),
    data=[neighborhoods],
    views=[
        ak.Map(
            camera=ak.Camera(zoom=12),
            layers=[
                ak.Layer(neighborhoods, id="neighborhoods_layer").style(
                    color="#3498db",
                    opacity=0.7,
                )
            ],
        ),
        ak.Scatterplot(
            source=neighborhoods,
            x="shape_area",
            y="shape_leng",
            title="Neighborhood area and perimeter",
            width=600,
            selection=brush,
        ),
    ],
    links=[ak.Link(brush, target="neighborhoods_layer")],
    layout=ak.Layout(type="horizontal"),
)

spec.to_dict()              # plain UrbanSpec dict
spec.save_json("spec.json") # write UrbanSpec JSON
spec.save_html("map.html")  # standalone HTML (no Python runtime required)
spec.validate()             # check against packaged UrbanSpec schema
spec.widget()               # display in Jupyter / JupyterLab / VS Code / Colab
# spec.window(height="760px")  # open in a native desktop window
```

:::warning WebGPU required
Maps and GPU computations run on WebGPU inside the browser or webview runtime. We recommend recent versions of **Chrome**, **Edge**, or **Safari**. See the browser support table in the [Introduction](/introduction).
:::

## Spec structure

An `ak.Spec` mirrors the sections of an [UrbanSpec](/grammar/#spec-structure). Each Python builder serializes into the corresponding UrbanSpec section:

| Argument | Purpose |
|---|---|
| `metadata` | Optional `ak.Metadata(title, description)` used by HTML/window hosts (not serialized into the UrbanSpec). |
| `data` | List of [data sources](#data) (`GeoJSON`, `CSV`, `JSON`, `OSM`, `GeoTIFF`). |
| `transforms` | List of [spatial operations](#joins-and-heatmaps) (`SpatialJoin`, `Heatmap`) and [compute passes](#compute) (`Compute.gpgpu`, `Compute.render`). |
| `views` | List of [maps](#map) (`Map`) and [plots](#plot) (`Histogram`, `Barchart`, `Scatterplot`, `Table`, `ParallelCoordinates`, `Heatmatrix`, `EventSeries`, `Timeseries`). |
| `links` | List of `ak.Link(selection, target)` connecting plot selections to map layers. |
| `layout` | `ak.Layout(type, columns, gap)` arranging maps and plots (`'vertical'`, `'horizontal'`, or `'grid'`). |

### Exporting and running specs

| Method / Helper | Purpose |
|---|---|
| `spec.to_dict()` | Returns the serialized UrbanSpec as a JSON-compatible Python `dict`. |
| `spec.save_json(path)` | Writes the UrbanSpec JSON to disk. |
| `spec.save_html(path, height=...)` | Writes a self-contained HTML file with the bundled runtime — no Python server needed. |
| `spec.validate()` | Validates against the packaged `urbanspec.json` schema (requires `pyautark[validation]`). |
| `spec.widget()` | Renders an `anywidget` instance in Jupyter, JupyterLab, VS Code, or Colab (requires `pyautark[widget]`). |
| `spec.window(height=...)` | Opens the bundled runtime in a native window via `pywebview` (requires `pyautark[desktop]`). |
| `ak.cli(spec)` | Turns a Python script into a CLI supporting `--output`, `--html`, `--validate`, `--json`, `--height`, or default window display. |

## Data

Every data source takes a table `name` (serialized as `outputTableName`) and an optional `workspace` name. Pass a URL (`url=...`) or inline Python objects (`values=...`).

| Builder | Main arguments |
|---|---|
| `ak.GeoJSON` | `name`, `url` or `values`, `coordinate_format` (default `'EPSG:4326'`), `layer_type`, `workspace`. Also `GeoJSON.from_dataframe(name, df, latitude=..., longitude=...)` and `GeoJSON.from_geopandas(name, gdf)`. |
| `ak.CSV` | `name`, `url` or `values`, `delimiter`, `geometry=ak.latlng(lat, lon)` or `ak.wkt(column)`, `workspace`. |
| `ak.JSON` | `name`, `url` or `values`, optional `geometry=ak.latlng(...)` or `ak.wkt(...)`, `workspace`. |
| `ak.OSM` | `name`, `geocode_area` + `area` (or `bbox=(west, south, east, north)`), `layers` (`surface`, `parks`, `water`, `roads`, `buildings`), optional `source="pbf"` + `pbf_file_url`, `workspace`. |
| `ak.GeoTIFF` | `name`, `url`, `coordinate_format`, `max_pixels`, `resample_method`, `workspace`. |

### DataFrames and GeoPandas

Pass in-memory `pandas` DataFrames or `GeoPandas` GeoDataFrames directly without writing intermediate files:

```python
import geopandas as gpd
import pyautark as ak

gdf = gpd.read_file("neighborhoods.geojson")
neighborhoods = ak.GeoJSON.from_geopandas("neighborhoods", gdf)  # reprojects to EPSG:4326

trees = ak.GeoJSON.from_dataframe("trees", df, latitude="lat", longitude="lon")
```

See the [GeoPandas Workflow](/pyautark/examples/geopandas-workflow) and [OSMnx Workflow](/pyautark/examples/osmnx-workflow) examples.

### Workspaces

The first source loaded into a workspace sets its extent; later sources in the same workspace are clipped to that extent. Pass `workspace="name"` on sources, transforms, maps, and plots to keep independent areas separate — each workspace can even reuse the same table names.

See the [OSM Layers in Two Workspaces](/pyautark/examples/osm-layers-workspaces) example.

### Joins and heatmaps

Spatial operations are passed in `transforms=[...]` and serialize into the UrbanSpec's `data` array:

- **`ak.SpatialJoin(root, join, near=..., group_by=[...])`** aggregates features from `join` onto `root` using helpers like `ak.count()`, `ak.sum(col)`, `ak.avg(col)`, `ak.min(col)`, `ak.max(col)`, and `ak.collect(col)`. Joined fields are stored under `properties.sjoin.<fn>.<table>`.
- **`ak.Heatmap(source, output, grid=ak.HeatmapGrid(rows, columns), near=..., group_by=[...])`** aggregates point or polygon features into a grid raster table.

```python
join = ak.SpatialJoin(
    root=neighborhoods,
    join=trees,
    group_by=[ak.count(), ak.collect("species")],
)
```

See the [Spatial Join](/pyautark/examples/spatial-join) and [Heatmap over GeoJSON](/pyautark/examples/heatmap-geojson) examples.

## Compute

GPU compute passes are passed in `transforms=[...]` and serialize into the UrbanSpec's `compute` array:

- **`ak.Compute.gpgpu(source, variable_mapping, wgsl_body, result_field, output=...)`** runs a WGSL function per feature. Without `output`, it writes `properties.compute.<result_field>` onto `source`; with `output`, it creates a new table.
- **`ak.Compute.render(output, layers, viewpoints, aggregation, tile_size=...)`** runs GPU render-based analyses such as sky exposure or visibility and writes a new table.

```python
sky = ak.Compute.render(
    output="sky",
    layers=[{"id": "buildings", "source": "mnt_buildings", "type": "buildings"}],
    viewpoints={"source": "mnt_roads", "sampling": {"directions": 8}},
    aggregation={"type": "classes", "includeBackground": True},
    tile_size=64,
)
```

See the [GPU Compute](/pyautark/examples/compute-function) and [Sky Exposure](/pyautark/examples/sky-exposure) examples.

## Map

Create a map view with `ak.Map(layers=[...], camera=..., basemap=..., name=..., workspace=...)`.

Each layer is built with `ak.Layer(source, id=..., visible=...)` and configured fluently:

- **`.style(color, opacity, strokeColor, width, size)`** — fixed color, opacity, polygon outline, line width, or point radius in meters (`pointSize`).
- **`.encode(color=ak.field(path, scale))`** — data-driven colormap using `ak.Scale(type, scheme, domain, colors, domain_strategy, percentiles)`.
- **`visible=False`** — loads the layer hidden (`isSkip: true`) so the user can toggle it in the map's layer list.

### Basemaps

`ak.Map(basemap=...)` draws web map tiles beneath the layers using a preset string (`"esriWorldImagery"`, `"openStreetMap"`, `"osmLight"`, `"osmDark"`) or `ak.Basemap(source, opacity=..., title=...)`:

```python
ak.Map(
    basemap=ak.Basemap("esriWorldImagery", opacity=0.85, title="Satellite"),
    camera=ak.Camera(zoom=13, pitch=45),
    layers=[ak.Layer(neighborhoods).style(opacity=0.5)],
)
```

See the [Map Layers](/pyautark/examples/simple-geojson-map) examples.

## Plot

`pyautark` provides dedicated plot builders that serialize to UrbanSpec `plot` entries:

| Builder | Mark / Use |
|---|---|
| `ak.Barchart` | Categorical bar chart |
| `ak.Histogram` | Binned 1D distribution (`bins=...`) |
| `ak.Scatterplot` | 2D quantitative scatter plot |
| `ak.Table` | Sortable attribute table |
| `ak.ParallelCoordinates` | Multi-axis comparison |
| `ak.Heatmatrix` | 2D binned / categorical matrix |
| `ak.EventSeries` | Temporal event binning over collected timestamps |
| `ak.Timeseries` | Time-series line chart |

Attach an interactive selection (`ak.interval("name")` for brushing or `ak.point("name")` for clicking or `ak.multi("name")` for multiple selections) to a plot and connect it to a map layer with `ak.Link`:

```python
brush = ak.interval("tree_count_brush")
hist = ak.Histogram(source=neighborhoods, x="sjoin.count.trees", bins=20, selection=brush)
link = ak.Link(brush, target="neighborhoods_layer", action="highlight")
```

Give plots in a `'grid'` layout an explicit `width` and `height` in pixels so they fit their cells cleanly.

See the [Plots](/pyautark/examples/barchart-click) examples.

## Jupyter widgets and Python reactivity

`spec.widget()` renders using the runtime bundled inside the Python package — no local server is required, and it works in **Jupyter**, **JupyterLab**, **VS Code**, and **Google Colab**.

### Observing plot brushes

Selections sync back to Python on `w.selections`, keyed by the selection's name:

```python
brush = ak.interval("area_brush")
w = spec.widget()
w  # display in notebook; brush the plot, then read:
w.selections  # {'area_brush': [0, 2, 5]}
w.observe(lambda change: print(change["new"]), names="selections")
```

### Map picking, hiding, and tooltips from Python

Three reactive widget traits update a drawn map immediately without rebuilding it:

- **`w.pick` and `w.picked`:** set `w.pick = ["neighborhoods"]` to enable double-click picking; `w.picked` reports `{table: [position, ...]}` in row order and can also be set from Python to highlight specific features.
- **`w.hidden`:** set `w.hidden = {"neighborhoods": [2, 5]}` to hide features immediately while preserving pan and zoom. Hidden features are neither drawn nor picked.
- **`w.feature_tooltip`:** set `w.feature_tooltip = {"neighborhoods": {"ntaname": "Neighborhood", "area_label": "Area"}}` to show a hover tooltip with formatted text values from inline GeoJSON properties.

## Python to UrbanSpec reference

Each Python builder maps directly to standard [UrbanSpec](/grammar/) fields:

| Python | UrbanSpec |
|---|---|
| source `name` | `outputTableName` |
| source `url` / `values` | `geojsonFileUrl` / `geojsonObject` (`csvFileUrl`, `csvObject`, ...) |
| `ak.latlng(lat, lon)`, `ak.wkt(col)` | `geometryColumns` |
| `OSM(area=..., layers=[...])`, `OSM(bbox=...)` | `queryArea`, `autoLoadLayers` |
| `Layer(source, id=..., visible=False)` | `dataRef`, `title`, `isSkip` |
| `.encode(color=ak.field(path, scale))` | `getFnv`, `isColorMap`, `colorMapInterpolator`, ... |
| `ak.Scale(type="categorical", domain=[...], colors=[...])` | `colorMapDomain`, `colorMapCategoryColors` |
| `.style(color, opacity, strokeColor, width, size)` | `color`, `opacity`, `stroke`, `width`, `pointSize` |
| `SpatialJoin(root, join)` | `data` entry with `type: 'join'` |
| `Heatmap(source, output)` | `data` entry with `type: 'heatmap'` |
| `Compute.gpgpu(...)` / `Compute.render(...)` | `compute` entries (`wgslFunction` / `type: 'render'`) |
| `Map(name=..., basemap=..., camera=...)` | `map` with `id`, `basemap`, `camera` |
| `Link(selection, target)` | `links[]` |

Fields without a corresponding UrbanSpec property emit a Python `UserWarning` and are omitted. Browse the [pyautark Examples](/pyautark/examples/) to see full scripts for each workflow.

</div>
