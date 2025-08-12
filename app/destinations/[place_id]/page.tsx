


"use client";
import * as React from "react";
import MapWrapper from "./MapWrapper";
import axios from "axios";

// --- Helper functions for data fetching ---
async function getPlaceDetails(place_id: string) {
  // Use the Next.js API route to avoid CORS issues
  const res = await axios.get("/api/google-place-details", {
    params: { place_id },
  });
  if (res.data.status !== "OK") throw new Error(res.data.error_message || "Failed to fetch place details");
  return res.data.result;
}

async function getWeather(lat: number, lon: number) {
  const res = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather`,
    {
      params: {
        lat,
        lon,
        appid: process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY,
        units: "metric",
      },
    }
  );
  return res.data;
}

async function getAttractions(lat: number, lng: number) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const url = `${baseUrl.replace(/\/$/, "")}/api/attractions`;
  const res = await axios.get(url, { params: { lat, lng } });
  return res.data;
}

async function getCostEstimate() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const url = `${baseUrl.replace(/\/$/, "")}/api/cost`;
  const res = await axios.get(url);
  return res.data;
}

export default function DestinationDetails({ params }: { params: Promise<{ place_id: string }> }) {
  // Unwrap params using React.use() for Next.js compatibility
  // @ts-ignore
  const { place_id } = React.use(typeof params.then === "function" ? params : { then: undefined, place_id: params.place_id });
  const [place, setPlace] = React.useState<any>(null);
  const [weather, setWeather] = React.useState<any>(null);
  const [attractions, setAttractions] = React.useState<any[]>([]);
  const [cost, setCost] = React.useState<any>(null);
  const [selectedAttraction, setSelectedAttraction] = React.useState<any>(null);

  React.useEffect(() => {
    async function fetchData() {
      const place = await getPlaceDetails(place_id);
      setPlace(place);
      if (place.geometry?.location) {
        const weather = await getWeather(place.geometry.location.lat, place.geometry.location.lng);
        setWeather(weather);
        const attractions = await getAttractions(place.geometry.location.lat, place.geometry.location.lng);
        setAttractions(attractions);
        const cost = await getCostEstimate();
        setCost(cost);
      }
    }
    fetchData();
  }, [place_id]);
  // When a marker is clicked, update selectedAttraction
  const handleMarkerClick = (marker: any) => {
    // If it's the main destination, clear selection
    if (marker.label === "D") {
      setSelectedAttraction(null);
    } else {
      setSelectedAttraction(marker);
    }
  };

  // Show details for selected attraction or main place
  const display = selectedAttraction || place;

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded shadow">
      <h1 className="text-2xl font-bold mb-2">{display?.name}</h1>
      <div className="mb-2 text-gray-500">{display?.formatted_address || display?.vicinity}</div>
      {selectedAttraction && selectedAttraction.photos && selectedAttraction.photos.length > 0 && (
        <img
          src={`https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${selectedAttraction.photos[0].photo_reference}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`}
          alt={selectedAttraction.name}
          className="mb-4 w-full h-48 object-cover rounded shadow"
        />
      )}
      {weather && !selectedAttraction && (
        <div className="mb-4">
          <div className="font-semibold">Weather:</div>
          <div>{weather.weather[0].main}, {weather.main.temp}°C</div>
        </div>
      )}
      {place?.geometry?.location && (
        <div className="mb-4">
          <MapWrapper
            lat={place.geometry.location.lat}
            lng={place.geometry.location.lng}
            markers={[
              {
                lat: place.geometry.location.lat,
                lng: place.geometry.location.lng,
                label: "D",
                info: `<b>${place.name}</b><br/>${place.formatted_address}`,
                name: place.name,
                formatted_address: place.formatted_address,
              },
              ...attractions.slice(0, 5).map((a: any, i: number) => ({
                lat: a.geometry.location.lat,
                lng: a.geometry.location.lng,
                label: String(i + 1),
                info: `<b>${a.name}</b><br/>${a.vicinity || ""}`,
                ...a,
              })),
            ]}
            onMarkerClick={handleMarkerClick}
          />
        </div>
      )}
      <div className="mb-2">
        <div className="font-semibold">Attractions:</div>
        {attractions.length > 0 ? (
          <ul className="list-disc ml-6">
            {attractions.slice(0, 5).map((a: any) => (
              <li key={a.place_id} className={selectedAttraction?.place_id === a.place_id ? "font-bold text-blue-600" : ""}>
                {a.name}
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-gray-400">No attractions found.</div>
        )}
      </div>
      <div>
        <div className="font-semibold">Estimated Cost:</div>
        {cost ? (
          <ul className="list-disc ml-6">
            <li>Hotel: {cost.hotel}</li>
            <li>Food: {cost.food}</li>
            <li>Attractions: {cost.attractions}</li>
            <li>Transport: {cost.transport}</li>
            <li>Total: {cost.total}</li>
          </ul>
        ) : (
          <div className="text-gray-400">No cost data.</div>
        )}
      </div>
      {selectedAttraction && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900 rounded shadow-lg flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="font-semibold text-lg mb-2">Attraction Details</div>
            <div className="mb-1"><span className="font-semibold">Name:</span> {selectedAttraction.name}</div>
            <div className="mb-1"><span className="font-semibold">Address:</span> {selectedAttraction.vicinity}</div>
            {selectedAttraction.rating && (
              <div className="mb-1 flex items-center">
                <span className="font-semibold mr-1">Rating:</span>
                <span className="text-yellow-500">★</span> {selectedAttraction.rating} ({selectedAttraction.user_ratings_total} reviews)
              </div>
            )}
            {selectedAttraction.price_level && (
              <div className="mb-1"><span className="font-semibold">Price Level:</span> {"$".repeat(selectedAttraction.price_level)}</div>
            )}
            {selectedAttraction.types && (
              <div className="mb-1"><span className="font-semibold">Type:</span> {selectedAttraction.types.join(", ")}</div>
            )}
            {selectedAttraction.opening_hours && (
              <div className="mb-1">
                <span className="font-semibold">Open Now:</span> {selectedAttraction.opening_hours.open_now ? "Yes" : "No"}
              </div>
            )}
            {selectedAttraction.website && (
              <div className="mb-1">
                <span className="font-semibold">Website:</span> <a href={selectedAttraction.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Visit</a>
              </div>
            )}
            {selectedAttraction.formatted_phone_number && (
              <div className="mb-1"><span className="font-semibold">Phone:</span> {selectedAttraction.formatted_phone_number}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
