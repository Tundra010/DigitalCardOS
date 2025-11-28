export default function StepWelcome({ next }) {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Welcome to Your Digital Identity</h1>
      <p className="mt-4 text-gray-600 dark:text-gray-300">
        We’ll help you build your perfect digital business card in a few steps.
      </p>

      <button onClick={next} className="mt-10 px-8 py-3 bg-neon text-white rounded-xl glow">
        Begin
      </button>
    </div>
  );
}
