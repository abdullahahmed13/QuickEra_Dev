"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    google?: any;
    __initQuickEraMaps?: () => void;
    gm_authFailure?: () => void;
  }
}

const LIGHT_MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#e8e5de" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#3a3a39" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f4f1eb" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#d5d0c8" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#c8ccc7" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#d8dccd" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
];

const DARK_MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#2a2a2a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#c9c5be" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1f1f1e" }] },
  { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#5a5752" }] },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#323230" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#9c978e" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#283026" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#444440" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#2f2f2d" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#bdb8ae" }] },
  { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#4d4b46" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#5d584e" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#1f2b2c" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#8a9896" }] },
];

let mapsPromise: Promise<void> | null = null;
let mapsScript: HTMLScriptElement | null = null;
const authFailureHandlers = new Set<() => void>();

function loadMaps() {
  if (typeof window === "undefined") return Promise.reject(new Error("Browser only"));
  if (window.google?.maps) return Promise.resolve();
  if (mapsPromise) return mapsPromise;

  mapsPromise = new Promise<void>((resolve, reject) => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "AIzaSyC_poY9u57toWlNmTpIQmEjM7dw2zUJjh4";
    if (!key) {
      mapsPromise = null;
      reject(new Error("Missing Google Maps API key"));
      return;
    }

    const cleanup = () => {
      if (mapsScript) {
        mapsScript.remove();
        mapsScript = null;
      }
      mapsPromise = null;
    };

    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("Google Maps timed out"));
    }, 6000);

    window.__initQuickEraMaps = () => {
      window.clearTimeout(timeout);
      resolve();
    };

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=__initQuickEraMaps`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      window.clearTimeout(timeout);
      cleanup();
      reject(new Error("Google Maps failed to load"));
    };
    mapsScript = script;
    document.head.appendChild(script);
  });

  return mapsPromise;
}

export default function GoogleMap({
  lat,
  lng,
  zoom = 15,
  label,
  loadingLabel,
  fallbackHref,
  className = "aspect-[16/10] w-full",
  mapStyle = "light",
}: {
  lat: number;
  lng: number;
  zoom?: number;
  label: string;
  loadingLabel?: string;
  fallbackHref?: string;
  className?: string;
  mapStyle?: "light" | "dark";
}) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const dark = mapStyle === "dark";

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    let map: any;
    let cancelled = false;
    let fallbackTimer: number | undefined;
    const onAuthFailure = () => setFailed(true);
    authFailureHandlers.add(onAuthFailure);
    window.gm_authFailure = () => authFailureHandlers.forEach((handler) => handler());

    const init = async () => {
      try {
        await loadMaps();
        if (cancelled || !window.google?.maps) return;
        const google = window.google;
        map = new google.maps.Map(node, {
          center: { lat, lng },
          zoom,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          zoomControl: false,
          disableDefaultUI: true,
          gestureHandling: "none",
          draggable: false,
          scrollwheel: false,
          disableDoubleClickZoom: true,
          keyboardShortcuts: false,
          clickableIcons: false,
          styles: dark ? DARK_MAP_STYLES : LIGHT_MAP_STYLES,
        });
        new google.maps.Marker({
          position: { lat, lng },
          map,
          title: label,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: "#b6942f",
            fillOpacity: 1,
            strokeColor: dark ? "#eaddb8" : "#272726",
            strokeWeight: 2,
          },
        });
        fallbackTimer = window.setTimeout(() => setFailed(true), 3000);
        google.maps.event.addListenerOnce(map, "idle", () => {
          if (fallbackTimer) window.clearTimeout(fallbackTimer);
          setLoading(false);
        });
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          init();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      authFailureHandlers.delete(onAuthFailure);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [lat, lng, zoom, label, dark]);

  if (failed) {
    return (
      <div className={`relative overflow-hidden border border-ink/15 bg-grey ${className}`}>
        <iframe
          title={label}
          src={`https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`}
          className={`pointer-events-none h-full w-full border-0 ${dark ? "map-iframe-dark" : ""}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        {fallbackHref && (
          <a
            href={fallbackHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="absolute inset-0 z-10 cursor-pointer"
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <div ref={container} role="region" aria-label={label} aria-busy={loading} className="h-full w-full border border-ink/15 bg-grey" />
      {loading && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-grey/85">
          <span className="flex items-center gap-2 border border-ink/15 bg-beige/90 px-4 py-2 text-[0.72rem] font-medium text-ink/75">
            <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            {loadingLabel ?? label}
          </span>
        </div>
      )}
      {fallbackHref && (
        <a
          href={fallbackHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="absolute inset-0 z-10 cursor-pointer"
        />
      )}
    </div>
  );
}
