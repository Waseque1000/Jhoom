"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "leaflet/dist/leaflet.css";
import { CHT_DISTRICTS_GEOJSON, CHT_MAP_LANDMARKS } from "@/lib/cht-geojson";

const BASEMAPS = {
  topo: {
    id: "topo",
    bn: "পাহাড় ও ভূপ্রকৃতি",
    en: "Topographic",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    attribution:
      "Tiles &copy; Esri — Esri, USGS, NOAA | Boundaries: geoBoundaries BGD ADM2",
    maxZoom: 16,
  },
  satellite: {
    id: "satellite",
    bn: "স্যাটেলাইট",
    en: "Satellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution:
      "Imagery &copy; Esri, Maxar, Earthstar Geographics | Boundaries: geoBoundaries",
    maxZoom: 16,
  },
  street: {
    id: "street",
    bn: "সড়ক ও উপজেলা (OSM)",
    en: "OpenStreetMap",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution:
      "&copy; OpenStreetMap contributors | Boundaries: geoBoundaries BGD ADM2",
    maxZoom: 17,
  },
};

const DISTRICTS_LIST = CHT_DISTRICTS_GEOJSON.features.map((f) => f.properties);

const DOT_COLOR = {
  khagrachhari: "#059669",
  rangamati: "#0284c7",
  bandarban: "#d97706",
};

export default function ChtSchematicMap({ isEnglish = false }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const geoLayerRef = useRef(null);
  const markerGroupRef = useRef(null);
  const districtLayersRef = useRef({});
  const allBoundsRef = useRef(null);
  const selectedIdRef = useRef("all");

  const [basemap, setBasemap] = useState("topo");
  const [selectedId, setSelectedId] = useState("all");
  const [showLandmarks, setShowLandmarks] = useState(true);
  const [mapReady, setMapReady] = useState(false);

  selectedIdRef.current = selectedId;

  const selectedDistrict = DISTRICTS_LIST.find((d) => d.id === selectedId) || null;

  // Initialize Leaflet map once on client
  useEffect(() => {
    let cancelled = false;
    let mapInstance = null;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapContainerRef.current) return;

      mapInstance = L.map(mapContainerRef.current, {
        center: [22.58, 92.26],
        zoom: 8,
        minZoom: 7,
        maxZoom: 16,
        scrollWheelZoom: false,
        zoomControl: true,
      });

      mapRef.current = mapInstance;

      // Initial basemap
      const bm = BASEMAPS.topo;
      tileLayerRef.current = L.tileLayer(bm.url, {
        attribution: bm.attribution,
        maxZoom: bm.maxZoom,
      }).addTo(mapInstance);

      // Real ADM2 GeoJSON district boundaries
      const layersById = {};
      const geoLayer = L.geoJSON(CHT_DISTRICTS_GEOJSON, {
        style: (feature) => {
          const p = feature.properties;
          return {
            color: p.strokeColor,
            weight: 2.5,
            fillColor: p.fillColor,
            fillOpacity: 0.2,
            opacity: 0.92,
          };
        },
        onEachFeature: (feature, layer) => {
          const p = feature.properties;
          layersById[p.id] = layer;

          layer.bindTooltip(
            `<div style="font-family:inherit;line-height:1.35;">
              <div style="font-weight:700;font-size:13px;color:#1c1917;">${p.nameBn} (${p.nameEn})</div>
              <div style="font-size:11px;color:#44403c;">জনসংখ্যা: ${p.populationBn} · ${p.upazilasBn}</div>
              <div style="font-size:11px;color:#065f46;font-weight:600;">${p.circleBn} · ক্ষুদ্র নৃগোষ্ঠী ${p.indigenousPct}</div>
            </div>`,
            { sticky: true, direction: "top", opacity: 0.96 }
          );

          layer.on({
            mouseover: (e) => {
              e.target.setStyle({ weight: 3.8, fillOpacity: 0.34, opacity: 1 });
            },
            mouseout: (e) => {
              const cur = selectedIdRef.current;
              const isSelected = cur === p.id;
              const isDimmed = cur !== "all" && !isSelected;
              e.target.setStyle({
                color: p.strokeColor,
                weight: isSelected ? 3.8 : 2.3,
                fillColor: p.fillColor,
                fillOpacity: isSelected ? 0.32 : isDimmed ? 0.08 : 0.2,
                opacity: isDimmed ? 0.55 : 0.95,
              });
            },
            click: () => {
              setSelectedId(p.id);
              mapInstance.fitBounds(layer.getBounds(), {
                padding: [36, 36],
                maxZoom: 10,
              });
            },
          });
        },
      }).addTo(mapInstance);

      geoLayerRef.current = geoLayer;
      districtLayersRef.current = layersById;

      const allBounds = geoLayer.getBounds();
      allBoundsRef.current = allBounds;
      mapInstance.fitBounds(allBounds, { padding: [22, 22] });

      // Landmark pins layer
      const markerGroup = L.layerGroup().addTo(mapInstance);
      markerGroupRef.current = markerGroup;

      CHT_MAP_LANDMARKS.forEach((pt) => {
        const dotHex = DOT_COLOR[pt.district] || "#065f46";
        const icon = L.divIcon({
          className: "cht-map-pin",
          html: `<div style="width:14px;height:14px;border-radius:9999px;background:${dotHex};border:2.5px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>`,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
          popupAnchor: [0, -8],
        });

        L.marker([pt.lat, pt.lng], { icon })
          .bindPopup(
            `<div style="font-family:inherit;min-width:190px;line-height:1.45;">
              <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${dotHex};">${pt.districtBn}</div>
              <div style="font-size:14px;font-weight:700;color:#1c1917;margin-top:2px;">${pt.nameBn}</div>
              <div style="font-size:11px;color:#57534e;">${pt.nameEn}</div>
              <div style="font-size:12px;color:#292524;margin-top:5px;">${pt.typeBn}</div>
              <div style="font-size:10px;color:#78716c;margin-top:6px;font-family:monospace;">GPS: ${pt.lat.toFixed(4)}°N, ${pt.lng.toFixed(4)}°E</div>
            </div>`
          )
          .addTo(markerGroup);
      });

      setMapReady(true);

      // Recompute tile coverage after Reveal CSS transitions / responsive resizes
      const resizeTimer = window.setTimeout(() => {
        if (!cancelled && mapInstance) {
          mapInstance.invalidateSize();
        }
      }, 450);

      let ro = null;
      if (typeof ResizeObserver !== "undefined" && mapContainerRef.current) {
        ro = new ResizeObserver(() => {
          if (!cancelled && mapInstance) {
            mapInstance.invalidateSize();
          }
        });
        ro.observe(mapContainerRef.current);
      }

      mapInstance.__cleanupObservers = () => {
        window.clearTimeout(resizeTimer);
        if (ro) ro.disconnect();
      };
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapInstance) {
        mapInstance.__cleanupObservers?.();
        mapInstance.remove();
      }
      mapRef.current = null;
      tileLayerRef.current = null;
      geoLayerRef.current = null;
      markerGroupRef.current = null;
      districtLayersRef.current = {};
    };
  }, []);

  // Switch tile basemap dynamically
  useEffect(() => {
    let active = true;
    async function switchTiles() {
      if (!mapRef.current || !mapReady) return;
      const L = (await import("leaflet")).default;
      if (!active || !mapRef.current) return;

      if (tileLayerRef.current) {
        mapRef.current.removeLayer(tileLayerRef.current);
      }
      const bm = BASEMAPS[basemap] || BASEMAPS.topo;
      tileLayerRef.current = L.tileLayer(bm.url, {
        attribution: bm.attribution,
        maxZoom: bm.maxZoom,
      }).addTo(mapRef.current);
      tileLayerRef.current.bringToBack();
    }
    switchTiles();
    return () => {
      active = false;
    };
  }, [basemap, mapReady]);

  // Toggle landmark markers visibility
  useEffect(() => {
    if (!mapRef.current || !markerGroupRef.current) return;
    if (showLandmarks) {
      if (!mapRef.current.hasLayer(markerGroupRef.current)) {
        markerGroupRef.current.addTo(mapRef.current);
      }
    } else if (mapRef.current.hasLayer(markerGroupRef.current)) {
      mapRef.current.removeLayer(markerGroupRef.current);
    }
  }, [showLandmarks, mapReady]);

  // Highlight selected district style
  useEffect(() => {
    if (!geoLayerRef.current) return;
    geoLayerRef.current.eachLayer((layer) => {
      const p = layer.feature?.properties;
      if (!p) return;
      const isSelected = selectedId === p.id;
      const isDimmed = selectedId !== "all" && !isSelected;
      layer.setStyle({
        color: p.strokeColor,
        weight: isSelected ? 3.8 : 2.3,
        fillColor: p.fillColor,
        fillOpacity: isSelected ? 0.32 : isDimmed ? 0.08 : 0.2,
        opacity: isDimmed ? 0.55 : 0.95,
      });
    });
  }, [selectedId, mapReady]);

  function handleSelectDistrict(id) {
    setSelectedId(id);
    const map = mapRef.current;
    if (!map) return;
    if (id === "all") {
      if (allBoundsRef.current) {
        map.fitBounds(allBoundsRef.current, { padding: [22, 22] });
      }
      return;
    }
    const targetLayer = districtLayersRef.current[id];
    if (targetLayer) {
      map.fitBounds(targetLayer.getBounds(), { padding: [36, 36], maxZoom: 10 });
    }
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6 lg:p-7">
      {/* Header + Basemap Switcher */}
      <div className="flex flex-col justify-between gap-3 border-b border-stone-200 pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-folio text-[10.5px] font-semibold uppercase tracking-widest text-emerald-800 sm:text-[11px]">
            {isEnglish
              ? "FIG. 0 · REAL INTERACTIVE GEOGRAPHIC MAP (ADM2 BOUNDARIES + GPS)"
              : "চিত্র ০ · বাস্তব ভৌগোলিক মানচিত্র (প্রকৃত জেলা সীমানা ও জিপিএস অবস্থান)"}
          </p>
          <h3 className="font-display mt-0.5 text-lg font-semibold text-stone-900 sm:text-xl lg:text-2xl">
            {isEnglish
              ? "Interactive Map of Rangamati, Khagrachhari & Bandarban"
              : "পার্বত্য চট্টগ্রামের বাস্তব ইন্টারঅ্যাক্টিভ মানচিত্র"}
          </h3>
        </div>

        {/* Basemap Switcher */}
        <div className="grid w-full grid-cols-3 gap-1 rounded-xl border border-stone-200 bg-stone-100 p-1 sm:inline-flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-1.5">
          {Object.values(BASEMAPS).map((bm) => (
            <button
              key={bm.id}
              type="button"
              onClick={() => setBasemap(bm.id)}
              className={`rounded-lg px-2 py-1.5 text-center text-[11px] font-semibold transition sm:px-3 sm:py-1 sm:text-xs ${
                basemap === bm.id
                  ? "bg-emerald-950 text-white shadow-2xs"
                  : "text-stone-700 hover:bg-white hover:text-stone-950"
              }`}
            >
              {isEnglish ? bm.en : bm.bn}
            </button>
          ))}
        </div>
      </div>

      {/* Quick District Fly-To & Landmark Toggle Bar */}
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            onClick={() => handleSelectDistrict("all")}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedId === "all"
                ? "border-emerald-950 bg-emerald-950 text-white"
                : "border-stone-200 bg-stone-50 text-stone-700 hover:border-emerald-600"
            }`}
          >
            {isEnglish ? "All 3 Districts" : "তিন জেলা একসাথে"}
          </button>

          {[
            { id: "khagrachhari", bn: "খাগড়াছড়ি", en: "Khagrachhari", dot: "bg-emerald-600" },
            { id: "rangamati", bn: "রাঙামাটি", en: "Rangamati", dot: "bg-sky-600" },
            { id: "bandarban", bn: "বান্দরবান", en: "Bandarban", dot: "bg-amber-600" },
          ].map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => handleSelectDistrict(d.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedId === d.id
                  ? "border-emerald-950 bg-emerald-950 text-white"
                  : "border-stone-200 bg-white text-stone-700 hover:border-emerald-600"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${d.dot}`} />
              {isEnglish ? d.en : d.bn}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowLandmarks((v) => !v)}
          className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
            showLandmarks
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-stone-200 bg-white text-stone-600"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              showLandmarks ? "bg-emerald-600" : "bg-stone-300"
            }`}
          />
          {isEnglish ? "Landmark Pins (13)" : "দর্শনীয় স্থান পিন (১৩টি)"}
        </button>
      </div>

      {/* Live Leaflet Map Canvas */}
      <div className="relative z-0 mt-4 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
        {!mapReady && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-stone-100 text-sm font-medium text-stone-600">
            {isEnglish
              ? "Loading real geographic map..."
              : "বাস্তব ভৌগোলিক মানচিত্র লোড হচ্ছে..."}
          </div>
        )}
        <div
          ref={mapContainerRef}
          className="h-[340px] w-full sm:h-[450px] lg:h-[520px]"
          aria-label={
            isEnglish
              ? "Interactive real map of Khagrachhari, Rangamati, and Bandarban"
              : "খাগড়াছড়ি, রাঙামাটি ও বান্দরবানের বাস্তব ইন্টারঅ্যাক্টিভ মানচিত্র"
          }
        />
      </div>

      {/* Selected District Interactive Info Card */}
      {selectedDistrict ? (
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="min-w-0">
            <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
              {selectedDistrict.circleBn} · {selectedDistrict.upazilasBn}
            </p>
            <h4 className="font-display text-lg font-semibold text-stone-900">
              {selectedDistrict.nameBn}{" "}
              <span className="text-sm font-normal text-stone-500">
                ({selectedDistrict.nameEn})
              </span>
            </h4>
            <p className="mt-0.5 text-xs leading-relaxed text-stone-700">
              জনসংখ্যা ২০২২: <strong>{selectedDistrict.populationBn}</strong> · আয়তন:{" "}
              <strong>{selectedDistrict.areaBn}</strong> · ক্ষুদ্র নৃগোষ্ঠী:{" "}
              <strong>{selectedDistrict.indigenousPct}</strong> · সাক্ষরতা:{" "}
              <strong>{selectedDistrict.literacyBn}</strong>
            </p>
          </div>
          <Link
            href={selectedDistrict.href}
            className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-emerald-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800 sm:w-auto sm:py-2"
          >
            {selectedDistrict.nameBn} জেলার পূর্ণাঙ্গ প্রোফাইল →
          </Link>
        </div>
      ) : (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {[
            {
              id: "khagrachhari",
              bn: "খাগড়াছড়ি",
              sub: "মং সার্কেল · ৭,১৪,১১৯ জন · ৯ উপজেলা",
              href: "/khagrachhari",
              dot: "bg-emerald-600",
            },
            {
              id: "rangamati",
              bn: "রাঙামাটি",
              sub: "চাকমা সার্কেল · ৬,৪৭,৫৮৬ জন · ১০ উপজেলা",
              href: "/rangamati",
              dot: "bg-sky-600",
            },
            {
              id: "bandarban",
              bn: "বান্দরবান",
              sub: "বোমাং সার্কেল · ৪,৮১,১০৬ জন · ৭ উপজেলা",
              href: "/bandarban",
              dot: "bg-amber-600",
            },
          ].map((d) => (
            <Link
              key={d.id}
              href={d.href}
              className="group flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 transition hover:border-emerald-600 hover:bg-white"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${d.dot}`} />
                  <span className="font-display text-sm font-semibold text-stone-900 group-hover:text-emerald-900">
                    {d.bn}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[11px] text-stone-600">{d.sub}</p>
              </div>
              <span className="text-xs font-semibold text-emerald-800">→</span>
            </Link>
          ))}
        </div>
      )}

      <p className="mt-3 text-xs leading-relaxed text-stone-500">
        {isEnglish
          ? "Real administrative district boundaries (geoBoundaries BGD-ADM2) overlaid on Esri Topographic, Esri World Imagery, and OpenStreetMap tiles. Click any district polygon to focus or click any pin for GPS coordinates and landmark details."
          : "মানচিত্র সূত্র: geoBoundaries বাংলাদেশ ADM2 প্রকৃত জেলা সীমানা, Esri টপোগ্রাফিক ও স্যাটেলাইট চিত্র এবং OpenStreetMap। যেকোনো জেলার সীমানায় ক্লিক করলে জেলাটি জুম হবে এবং যেকোনো পিনে ক্লিক করলে প্রকৃত জিপিএস অবস্থান ও বিবরণ দেখাবে।"}
      </p>
    </div>
  );
}
