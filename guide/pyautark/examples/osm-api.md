---
title: 'OSM: Overpass API'
aside: true
outline: deep
---

<div class="case-tags">
  <a class="case-tag case-tag--data" href="/pyautark/#data">data</a>
  <a class="case-tag case-tag--map" href="/pyautark/#map">map</a>
</div>

# OSM: Overpass API

Load OpenStreetMap surface, parks, water, roads, and 3D buildings for Lower Manhattan via `ak.OSM`.

## Python Script

```python
from __future__ import annotations

from pathlib import Path

import pyautark as ak

osm = ak.OSM(
    "osm",
    geocode_area="New York",
    area="Financial District",
    layers=["surface", "parks", "water", "roads", "buildings"],
)

spec = ak.Spec(
    data=[osm],
    views=[
        ak.Map(
            layers=[
                ak.Layer("osm_surface", id="surface_layer"),
                ak.Layer("osm_water", id="parks_layer"),
                ak.Layer("osm_parks", id="water_layer"),
                ak.Layer("osm_roads", id="roads_layer"),
            ]
        )
    ],
)

if __name__ == "__main__":
    spec.window(height="760px")
```

::: tip Run in Jupyter or standalone HTML
Replace `spec.window(...)` with `spec.widget()` inside a Jupyter notebook (requires `pip install "pyautark[widget]"`) or `spec.save_html("out.html")` to export a standalone web page.
:::

This example comes from the [pyautark repository](https://github.com/urban-toolkit/pyautark/blob/main/examples/python/osm_api.py).
