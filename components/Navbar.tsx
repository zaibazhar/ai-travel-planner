"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 card shadow-none border-b dark:border-b-gray-800">
      <div className="flex items-center gap-8">
        <Link href="/" className="font-bold text-2xl text-[var(--color-primary)] tracking-tight">AI Travel Planner</Link>
        <div className="hidden md:flex gap-4">
          <Link href="/trips" className="nav-link">Trips</Link>
          <Link href="/plan" className="nav-link">Plan</Link>
          <Link href="/destinations" className="nav-link">Destinations</Link>
          <Link href="/collaborate" className="nav-link">Collaborate</Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {session ? (
          <>
            <span className="text-gray-700 dark:text-gray-200 text-sm font-medium hidden sm:inline-block">{session.user?.email}</span>
            <Link href="/profile" className="btn-accent">Profile</Link>
            <button onClick={() => signOut()} className="btn-primary bg-red-500 hover:bg-red-600">Sign out</button>
          </>
        ) : (
          <Link href="/auth/signin" className="btn-primary">Sign in</Link>
        )}
      </div>
    </nav>
  );
}
