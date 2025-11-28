export default function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-6">
      <div className="frost-card p-10 rounded-3xl">
        <h1 className="text-4xl font-bold text-green-600">✅ Payment Successful</h1>
        <p className="mt-4 text-gray-800 dark:text-gray-200">
          Your subscription is now active. You can start building your card!
        </p>

        <a href="/dashboard">
          <button className="mt-6 px-6 py-3 bg-neon text-white rounded-xl glow">
            Go to Dashboard
          </button>
        </a>
      </div>
    </div>
  );
}
