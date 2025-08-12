"use client";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[60vh] bg-gradient-to-br from-blue-600 via-cyan-500 to-green-400 text-white overflow-hidden">
      <Image
        src="/hero-travel.jpg"
        alt="Travel Hero"
        fill
        className="object-cover object-center opacity-60 -z-10"
        priority
      />
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl px-4 py-16">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Plan Your Dream Trip with AI</h1>
        <p className="text-lg md:text-2xl mb-8 font-medium drop-shadow">Discover, plan, and share amazing journeys with real-time collaboration and smart recommendations.</p>
        <Link href="/plan" className="px-8 py-3 rounded-full bg-white text-blue-700 font-bold text-lg shadow-lg hover:bg-blue-100 transition">Start Planning</Link>
      </div>
    </section>
  );
}
