import axios from "axios";

export default async function TripSharePage({ params }: { params: { shareId: string } }) {
  const { data: trip } = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/trip`, {
    params: { shareId: params.shareId },
  });

  if (!trip) return <div className="p-8">Trip not found.</div>;

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded shadow">
      <h1 className="text-2xl font-bold mb-2">{trip.title}</h1>
      <div className="mb-2 text-gray-500">Shared Trip Plan</div>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded whitespace-pre-line">{trip.plan}</pre>
      <div className="mt-4 text-xs text-gray-400">Share this link to collaborate: {`${process.env.NEXTAUTH_URL}/trip/${trip.shareId}`}</div>
    </div>
  );
}
