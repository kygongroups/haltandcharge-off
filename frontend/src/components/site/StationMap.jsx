import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Navigation, Clock, Zap, Car, Bell } from "lucide-react";
import { CONTEXT_STATES, MAP_SIZE, SOUTH_STATES, project } from "@/lib/southIndiaMap";
import { STATIONS, STATION_STATUS } from "@/lib/stations";
import { ROUTES } from "@/lib/site";

// Nudge labels off narrow coastlines, awkward shapes and station pins (map units, 1000 = box width).
const LABEL_OFFSETS = { kerala: [-70, 10], "andhra-pradesh": [-35, 65], "tamil-nadu": [40, -70] };
const pct = (v) => `${(v / MAP_SIZE) * 100}%`;

const PIN = {
  operational: { dot: "bg-brand", ring: "bg-brand/25" },
  development: { dot: "bg-amber-500", ring: "bg-amber-400/30" },
};

function Pin({ station, active, onHover }) {
  const { x, y } = project(station.lat, station.lng);
  const style = PIN[station.status] || PIN.development;
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: pct(x), top: pct(y) }}
      onMouseEnter={() => onHover(station.id)}
      onMouseLeave={() => onHover(null)}
      data-testid={`station-pin-${station.id}`}
    >
      <span className={`absolute inset-0 -m-2 rounded-full ${style.ring} motion-safe:animate-ping`} aria-hidden="true" />
      <span
        className={`relative block rounded-full border-[3px] border-surface shadow-md transition-transform ${style.dot} ${active ? "w-5 h-5 scale-110" : "w-4 h-4"}`}
        aria-hidden="true"
      />
      <span
        className={`absolute left-full top-1/2 -translate-y-1/2 ml-2 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] sm:text-[13px] leading-tight shadow-sm transition-colors ${
          active ? "border-fg bg-fg text-page" : "border-line bg-surface text-fg"
        }`}
        aria-hidden="true"
      >
        {station.name}
      </span>
    </div>
  );
}

// South India network map with every published station, open or being built.
export default function StationMap({ showList = true }) {
  const [active, setActive] = useState(null);
  const open = STATIONS.filter((s) => s.status === "operational").length;
  const building = STATIONS.filter((s) => s.status === "development").length;
  const summary = [open && `${open} open`, building && `${building} being built`].filter(Boolean).join(" and ");

  return (
    <div className={`grid gap-6 ${showList ? "lg:grid-cols-12" : ""}`} data-testid="station-map">
      <div className={`${showList ? "lg:col-span-7" : ""} card relative overflow-hidden`}>
        <div className="relative aspect-square max-w-[560px] mx-auto">
          <svg
            viewBox={`0 0 ${MAP_SIZE} ${MAP_SIZE}`}
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label={`Map of South India${summary ? ` with Halt & Charge stations: ${summary}` : ""}`}
          >
            <g className="fill-soft stroke-line" strokeWidth="1" strokeLinejoin="round">
              {CONTEXT_STATES.map((d, i) => (
                <path key={i} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            <g className="fill-brand-light stroke-brand" strokeOpacity="0.6" strokeWidth="1.2" strokeLinejoin="round">
              {SOUTH_STATES.map((s) => (
                <path key={s.id} d={s.d} vectorEffect="non-scaling-stroke" data-testid={`geo-state-${s.id}`} />
              ))}
            </g>
          </svg>

          {SOUTH_STATES.filter((s) => s.id !== "puducherry").map((s) => {
            const [dx, dy] = LABEL_OFFSETS[s.id] || [0, 0];
            return (
              <span
                key={s.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-min text-center leading-tight text-[11px] sm:text-[13px] font-medium text-fg-subtle pointer-events-none"
                style={{ left: pct(s.x + dx), top: pct(s.y + dy) }}
              >
                {s.name}
              </span>
            );
          })}

          {STATIONS.map((st) => (
            <Pin key={st.id} station={st} active={active === st.id} onHover={setActive} />
          ))}
        </div>

        <div className="absolute left-4 top-4 flex flex-wrap gap-x-4 gap-y-1 rounded-lg border border-line bg-surface/95 px-3 py-2 text-[13px] text-fg-muted" data-testid="station-map-legend">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand" aria-hidden="true" /> Open
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" aria-hidden="true" /> Being built
          </span>
        </div>
        <p className="absolute bottom-3 right-4 text-[11px] sm:text-xs text-fg-subtle">Boundaries: DataMeet · CC BY 2.5 IN</p>
      </div>

      {showList && (
        <div className="lg:col-span-5 flex flex-col gap-3">
          <ul className="space-y-3" data-testid="station-list">
            {STATIONS.map((st) => {
              const status = STATION_STATUS[st.status];
              const isOpen = st.status === "operational";
              return (
                <li
                  key={st.id}
                  onMouseEnter={() => setActive(st.id)}
                  onMouseLeave={() => setActive(null)}
                  className={`card p-5 transition-colors ${active === st.id ? "border-fg-subtle" : ""}`}
                  data-testid={`station-item-${st.id}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="flex items-center gap-2 text-lg font-normal text-fg">
                      <MapPin className="w-5 h-5 text-brand flex-shrink-0" /> {st.name}
                    </p>
                    <span className={`flex-shrink-0 text-[13px] font-medium px-2.5 py-0.5 rounded-full border ${status.cls}`}>{status.label}</span>
                  </div>
                  <p className="mt-1 ml-7 text-[15px] text-fg-muted">{st.place}</p>
                  <div className="mt-3 ml-7 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-fg">
                    <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-brand" /> {st.power}</span>
                    <span className="flex items-center gap-1.5"><Car className="w-4 h-4 text-brand" /> {st.bays} cars at once</span>
                    {isOpen && st.hours && <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-brand" /> {st.hours}</span>}
                  </div>
                  {isOpen && st.connectors?.length > 0 && (
                    <div className="mt-3 ml-7 flex flex-wrap gap-2">
                      {st.connectors.map((c) => (
                        <span key={c} className="text-sm font-medium px-2.5 py-1 rounded-full bg-brand-light text-brand-dark">{c}</span>
                      ))}
                    </div>
                  )}
                  {isOpen && st.mapsUrl && (
                    <a href={st.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 ml-7 inline-flex items-center gap-2 font-medium text-brand hover:underline">
                      <Navigation className="w-4 h-4" /> Get directions
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {!open && (
            <div className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="flex-1 text-[15px] text-fg-muted leading-relaxed">
                <strong className="font-medium text-fg">Want to know when they open?</strong> Tell us your city and the routes you
                drive, and we'll message you.
              </p>
              <Link to={`${ROUTES.drivers}#notify`} className="btn-secondary flex-shrink-0">
                <Bell className="w-4 h-4" /> Get notified
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
