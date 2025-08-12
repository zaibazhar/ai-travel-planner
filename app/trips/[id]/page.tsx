"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { pusherClient } from "../../../lib/pusher-client";

export default function TripEditPage({ params }: { params: { id: string } }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [trip, setTrip] = useState<any>(null);
  const [plan, setPlan] = useState("");
  const [collaborators, setCollaborators] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!params.id) return;
    axios.get(`/api/trip?id=${params.id}`).then(res => {
      setTrip(res.data);
      setPlan(res.data.plan);
      setCollaborators((res.data.collaborators || []).join(", "));
    });
    // Subscribe to Pusher for real-time updates
    const channel = pusherClient.subscribe(`trip-${params.id}`);
    channel.bind("plan-update", (data: any) => {
      setPlan(data.plan);
    });
    return () => {
      pusherClient.unsubscribe(`trip-${params.id}`);
    };
  }, [params.id]);

  if (status === "loading") return <div>Loading...</div>;
  if (!session) {
    if (typeof window !== "undefined") router.push("/auth/signin");
    return null;
  }

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      await axios.put("/api/trip", {
        id: params.id,
        plan,
        collaborators: collaborators.split(",").map((e) => e.trim()).filter(Boolean),
      });
    } catch {
      setError("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Trip</h1>
      <input
        className="w-full mb-2 p-2 border rounded"
        value={trip?.title || ""}
        disabled
      />
      <textarea
        className="w-full h-40 p-2 border rounded mb-2"
        value={plan}
        onChange={e => setPlan(e.target.value)}
      />
      <input
        className="w-full mb-2 p-2 border rounded"
        placeholder="Collaborators (comma-separated emails)"
        value={collaborators}
        onChange={e => setCollaborators(e.target.value)}
      />
      <button
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? "Saving..." : "Save"}
      </button>
      {error && <div className="text-red-500 mt-2">{error}</div>}
    </div>
  );
}
