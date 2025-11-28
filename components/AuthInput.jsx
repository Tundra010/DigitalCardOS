export default function AuthInput({ ...props }) {
  return (
    <input
      {...props}
      className="w-full px-4 py-3 rounded-xl border border-white/40 bg-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800 placeholder-gray-500"
    />
  );
}
