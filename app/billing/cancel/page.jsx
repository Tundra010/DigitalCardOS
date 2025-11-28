export default function Cancel() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-6">
      <div className="frost-card p-10 rounded-3xl">
        <h1 className="text-3xl font-bold text-red-500">Payment Canceled</h1>

        <a href="/pricing">
          <button className="mt-6 px-6 py-3 frost-card rounded-xl border border-white/20">
            Try Again
          </button>
        </a>
      </div>
    </div>
  );
}
