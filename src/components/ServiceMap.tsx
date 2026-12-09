import { LAND_GRID, GRID_STEP, LAT_TOP, LON_LEFT } from "./landDots";

/**
 * Flat dotted world map with the business location lit up.
 * Pure server component: no client JS. Colours come from the theme variables and the location
 * comes from `siteConfig.mapCenter`, so a new client only edits the config.
 */
const GAP = 5; // px between dots in the SVG
const COLS = LAND_GRID[0].length;
const ROWS = LAND_GRID.length;
const W = COLS * GAP;
const H = ROWS * GAP;
const GLOW = 17; // radius (in degrees) of the lit-up region around the pin

export default function ServiceMap({
  lat,
  lon,
  label,
  sub,
}: {
  lat: number;
  lon: number;
  label: string;
  sub: string;
}) {
  const px = ((lon - LON_LEFT) / GRID_STEP) * GAP + GAP / 2;
  const py = ((LAT_TOP - lat) / GRID_STEP) * GAP + GAP / 2;

  const near: { x: number; y: number; o: number; r: number }[] = [];
  const far: { x: number; y: number }[] = [];
  LAND_GRID.forEach((row, ri) => {
    for (let ci = 0; ci < COLS; ci++) {
      if (row[ci] !== "1") continue;
      const x = ci * GAP + GAP / 2;
      const y = ri * GAP + GAP / 2;
      const d = Math.hypot(x - px, y - py) / GAP * GRID_STEP; // distance in degrees
      if (d < GLOW) {
        const k = 1 - d / GLOW;
        near.push({ x, y, o: 0.35 + 0.65 * k, r: 1.5 + 0.9 * k });
      } else far.push({ x, y });
    }
  });

  const pinFrac = px / W;

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-white/[.04] p-2 shadow-layered sm:p-6">
      {/* Phones show a zoomed-in slice centred on the pin; larger screens show the whole map. */}
      <div
        className="relative ml-[clamp(-140%,calc(50%-var(--pin)*240%),0%)] w-[240%] sm:ml-0 sm:w-full"
        style={{ ["--pin" as string]: pinFrac }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="img"
          aria-label={`Dotted map centred on ${label}`}
        >
          <defs>
            <radialGradient id="sm-pin" cx="50%" cy="50%" r="50%">
              <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.5 }} />
              <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
            </radialGradient>
            <linearGradient id="sm-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".14" stopColor="#fff" stopOpacity="1" />
              <stop offset=".86" stopColor="#fff" stopOpacity="1" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="sm-mask">
              <rect width={W} height={H} fill="url(#sm-fade)" />
            </mask>
          </defs>

          <g mask="url(#sm-mask)">
            <g fill="#fff" fillOpacity=".2">
              {far.map((d, i) => (
                <circle key={i} cx={d.x} cy={d.y} r="1.5" />
              ))}
            </g>
            <g style={{ fill: "var(--accent)" }}>
              {near.map((d, i) => (
                <circle key={i} cx={d.x} cy={d.y} r={d.r.toFixed(2)} fillOpacity={d.o.toFixed(2)} />
              ))}
            </g>
          </g>

          {/* Location: soft glow, two pulsing rings, solid core */}
          <circle cx={px} cy={py} r="46" fill="url(#sm-pin)" />
          <circle className="map-ping" cx={px} cy={py} r="9" fill="none" strokeWidth="1.5" style={{ stroke: "var(--accent)" }} />
          <circle className="map-ping map-ping-2" cx={px} cy={py} r="9" fill="none" strokeWidth="1.5" style={{ stroke: "var(--accent)" }} />
          <circle cx={px} cy={py} r="6" fill="#fff" fillOpacity=".95" />
          <circle cx={px} cy={py} r="3.6" style={{ fill: "var(--accent)" }} />
        </svg>

        <div
          className="absolute z-10 whitespace-nowrap rounded-xl bg-ink/75 px-3 py-1.5 text-left shadow-layered backdrop-blur-md sm:px-3.5 sm:py-2"
          style={{ left: `calc(${pinFrac * 100}% + 18px)`, top: `${(py / H) * 100}%`, transform: "translateY(-50%)" }}
        >
          <p className="text-xs font-semibold text-white sm:text-sm">{label}</p>
          <p className="text-[11px] text-white/60 sm:text-xs">{sub}</p>
        </div>
      </div>
    </div>
  );
}
