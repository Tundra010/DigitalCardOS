export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-gray-600 mt-3">This page doesn’t exist.</p>
      <a href="/" className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md shadow">
        Go Home
      </a>
    </div>
  );
}
