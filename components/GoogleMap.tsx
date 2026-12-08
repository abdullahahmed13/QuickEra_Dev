"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    google?: any;
    __initQuickEraMaps?: () => void;
    gm_authFailure?: () => void;
  }
}

let mapsPromise: Promise<void> | null = null;
const authFailureHandlers = new Set<() => void>();

function loadMaps() {
  if (typeof window === "undefined") return Promise.reject(new Error("Browser only"));
  if (window.google?.maps) return Promise.resolve();
  if (mapsPromise) return mapsPromise;

  mapsPromise = new Promise<void>((resolve, reject) => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "AIzaSyC_poY9u57toWlNmTpIQmEjM7dw2zUJjh4";
    if (!key) {
      reject(new Error("Missing Google Maps API key"));
      return;
    }
    window.__initQuickEraMaps = () => resolve();
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__initQuickEraMaps`;
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error("Google Maps failed to load"));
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
}: {
  lat: number;
  lng: number;
  zoom?: number;
  label: string;
  loadingLabel?: string;
  fallbackHref?: string;
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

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
          styles: [
            { elementType: "geometry", stylers: [{ color: "#e8e5de" }] },
            { elementType: "labels.text.fill", stylers: [{ color: "#3a3a39" }] },
            { elementType: "labels.text.stroke", stylers: [{ color: "#f4f1eb" }] },
            { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
            { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#d5d0c8" }] },
            { featureType: "water", elementType: "geometry", stylers: [{ color: "#c8ccc7" }] },
            { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#d8dccd" }] },
            { featureType: "transit", stylers: [{ visibility: "off" }] },
          ],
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
            strokeColor: "#272726",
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
  }, [lat, lng, zoom, label]);

  if (failed) {
    return (
      <div className={`relative overflow-hidden border border-ink/15 bg-grey ${className}`}>
        <iframe
          title={label}
          src={`https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`}
          className="pointer-events-none h-full w-full border-0"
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
