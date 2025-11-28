export default function AuthButton({ children }) {
  return (
    <button
      type="submit"
      className="w-full py-3 rounded-xl font-semibold bg-blue-500 text-white hover:bg-blue-600 transition-all shadow-md"
    >
      {children}
    </button>
  );
}
