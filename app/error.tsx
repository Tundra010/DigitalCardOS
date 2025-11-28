"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col bg-gray-50 px-6 text-center">
      <h2 className="text-2xl font-semibold text-red-600">Something went wrong.</h2>
      <p className="text-gray-600 mt-2">{error.message}</p>
      <button onClick={() => reset()} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded shadow">
        Try again
      </button>
    </div>
  );
}
