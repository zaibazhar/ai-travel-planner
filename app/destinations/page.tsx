"use client";
import { useState } from "react";
import DestinationSearch from "../../components/DestinationSearch";
import { useRouter } from "next/navigation";

export default function DestinationsPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<any>(null);

  const handleSelect = (place: any) => {
    setSelected(place);
    router.push(`/destinations/${encodeURIComponent(place.place_id)}`);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Search Destinations</h1>
      <DestinationSearch onSelect={handleSelect} />
    </div>
  );
}
