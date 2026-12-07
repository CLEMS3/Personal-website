// Runs at build time only (imported by a server component), so the map geometry
// is baked into the static page and no map library ships to the browser.
import { geoConicEqualArea, geoEqualEarth, geoPath, type GeoProjection } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import world110 from "world-atlas/countries-110m.json";
import world50 from "world-atlas/countries-50m.json";
import { visitedCountries } from "./hobbies-data";

export type MapShape = { id: string; d: string };
export type MapDot = { id: string; x: number; y: number };
export type MapView = { shapes: MapShape[]; dots: MapDot[]; width: number; height: number };

type CountryFeature = Feature<Polygon | MultiPolygon>;

const WIDTH = 960;
const PAD = 4;
const ANTARCTICA = "010";
const FRANCE = "250";
/** Countries drawn as dots; their outlines are skipped so they are not drawn twice. */
const DOT_IDS = new Set(visitedCountries.filter((c) => c.point).map((c) => c.id));

function countries(topology: unknown): CountryFeature[] {
  const topo = topology as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topo, topo.objects.countries) as FeatureCollection<Polygon | MultiPolygon>;
  return fc.features
    .filter((f) => f.id && String(f.id) !== ANTARCTICA && !DOT_IDS.has(String(f.id)))
    .map((f) => (String(f.id) === FRANCE ? metropolitanOnly(f) : f));
}

/** Keep metropolitan France and Corsica only, so French Guiana is not shown as visited. */
function metropolitanOnly(f: CountryFeature): CountryFeature {
  if (f.geometry.type !== "MultiPolygon") return f;
  const coordinates = f.geometry.coordinates.filter((poly) => poly[0][0][0] > -20);
  return { ...f, geometry: { type: "MultiPolygon", coordinates } };
}

function render(features: CountryFeature[], projection: GeoProjection, height: number): MapView {
  const path = geoPath(projection).digits(0);
  const shapes = features.map((f) => ({ id: String(f.id), d: path(f) ?? "" })).filter((s) => s.d);
  const dots = visitedCountries
    .filter((c) => c.point)
    .map((c) => {
      const [x, y] = projection(c.point!) ?? [-1, -1];
      return { id: c.id, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
    })
    .filter((d) => d.x >= 0 && d.x <= WIDTH && d.y >= 0 && d.y <= height);
  return { shapes, dots, width: WIDTH, height };
}

/** The whole world (minus Antarctica), fitted to the width with the height hugging the land. */
function worldView(): MapView {
  const features = countries(world110);
  const all: FeatureCollection = { type: "FeatureCollection", features };
  const projection = geoEqualEarth().fitWidth(WIDTH - 2 * PAD, all);
  const [[x0, y0], [, y1]] = geoPath(projection).bounds(all);
  const [tx, ty] = projection.translate();
  projection.translate([tx - x0 + PAD, ty - y0 + PAD]);
  return render(features, projection, Math.ceil(y1 - y0 + 2 * PAD));
}

/** A closer, more detailed view of Western Europe and North Africa, in the same frame as the world view. */
function europeView(height: number): MapView {
  const projection = geoConicEqualArea()
    .parallels([38, 56])
    .rotate([-6, 0])
    .fitExtent(
      [
        [0, 0],
        [WIDTH, height],
      ],
      { type: "MultiPoint", coordinates: [[-10, 30.5], [21, 30.5], [-10, 59], [21, 59]] },
    );
  projection.clipExtent([
    [0, 0],
    [WIDTH, height],
  ]);
  const inFrame = (f: CountryFeature) => {
    const [[x0, y0], [x1, y1]] = geoPath(projection).bounds(f);
    return x1 > 0 && x0 < WIDTH && y1 > 0 && y0 < height;
  };
  return render(countries(world50).filter(inFrame), projection, height);
}

export function buildMaps(): { world: MapView; europe: MapView } {
  const world = worldView();
  return { world, europe: europeView(world.height) };
}
