"use client";
import Script from "next/script";

export default function MapScriptLoader() {
  return (
    <Script
      src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_MAPS_API_KEY}&callback=initMap`}
      strategy="afterInteractive"
      async
      defer
      id="google-maps-script"
      onLoad={() => {
        console.log("Google Maps script loaded");
      }}
    />
  );
}
