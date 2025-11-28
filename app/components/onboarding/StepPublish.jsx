"use client";

import Link from "next/link";

export default function StepPublish({ back }) {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Card Is Ready</h1>

      <p className="mt-4 text-gray-600 dark:text-gray-300">You can edit it anytime in your dashboard.</p>

      <Link href="/dashboard">
        <button className="mt-10 px-8 py-3 bg-neon text-white rounded-xl glow">Go to Dashboard</button>
      </Link>

      <button
        onClick={back}
        className="block mx-auto mt-6 px-6 py-2 frost-card border border-white/20 rounded-xl"
      >
        Back
      </button>
    </div>
  );
}
