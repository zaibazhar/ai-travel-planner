"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import DestinationSearch from "../../components/DestinationSearch";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { addDays, isBefore } from "date-fns";
import Image from "next/image";
import { CurrencyDollarIcon } from "@heroicons/react/24/solid";

const budgetOptions = [
  { label: "$100–$200", value: "100-200" },
  { label: "$200–$300", value: "200-300" },
  { label: "$300–$500", value: "300-500" },
  { label: "$500+", value: "500+" },
];

export default function PlanPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState<any>([
    {
      startDate: new Date(),
      endDate: addDays(new Date(), 3),
      key: "selection",
    },
  ]);
  const [budget, setBudget] = useState("");
  const [customBudget, setCustomBudget] = useState("");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (status === "loading") return <div>Loading...</div>;
  if (!session) {
    if (typeof window !== "undefined") router.push("/auth/signin");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      const res = await fetch("/api/ai-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          days: Math.max(
            1,
            Math.ceil(
              (dates[0].endDate - dates[0].startDate) / (1000 * 60 * 60 * 24) + 1
            )
          ),
          budget: budget === "custom" ? customBudget : budget,
        }),
      });
      const data = await res.json();
      if (res.ok) setPlan(data.plan);
      else setError(data.error || "Something went wrong");
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pb-16">
      {/* Hero Section */}
      <div className="relative w-full h-[320px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/plan-hero.jpg"
          alt="Plan your trip"
          fill
          className="object-cover object-center opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <div className="relative z-20 text-center text-white max-w-2xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2 drop-shadow-lg">Create Your Perfect Trip</h1>
          <p className="text-lg md:text-2xl mb-4 font-medium drop-shadow">AI-powered planning, beautiful destinations, and smart suggestions.</p>
        </div>
      </div>

      {/* Planner Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto mt-[-80px] bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 z-30 relative flex flex-col gap-6"
        style={{ boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)" }}
      >
        <div>
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">Destination</label>
          <DestinationSearch onSelect={place => setDestination(place.description)} />
        </div>
        <div>
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">Dates</label>
          <DateRange
            editableDateInputs={true}
            onChange={item => {
              if (isBefore(item.selection.startDate, new Date())) return;
              setDates([item.selection]);
            }}
            moveRangeOnFirstSelection={false}
            ranges={dates}
            minDate={new Date()}
            rangeColors={["#2563eb"]}
            className="rounded-lg shadow"
          />
        </div>
        <div>
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">Budget</label>
          <div className="flex flex-wrap gap-3 mb-2">
            {budgetOptions.map(opt => (
              <button
                type="button"
                key={opt.value}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-semibold shadow-sm transition-all ${budget === opt.value ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"}`}
                onClick={() => { setBudget(opt.value); setCustomBudget(""); }}
              >
                <CurrencyDollarIcon className="w-5 h-5" /> {opt.label}
              </button>
            ))}
            <button
              type="button"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-semibold shadow-sm transition-all ${budget === "custom" ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"}`}
              onClick={() => setBudget("custom")}
            >
              <CurrencyDollarIcon className="w-5 h-5" /> Custom
            </button>
          </div>
          {budget === "custom" && (
            <input
              className="w-full p-2 border rounded mt-2"
              placeholder="Enter custom budget (USD)"
              type="number"
              min="1"
              value={customBudget}
              onChange={e => setCustomBudget(e.target.value)}
              required
            />
          )}
        </div>
        <button
          type="submit"
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg transition"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Itinerary"}
        </button>
        {error && <div className="text-red-500 mt-4">{error}</div>}
        {plan && (
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl whitespace-pre-line">
            <h2 className="font-bold mb-2 text-lg">Your AI-Powered Itinerary:</h2>
            {plan}
          </div>
        )}
      </form>
    </div>
  );
}
