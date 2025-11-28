export default function Footer() {
  return (
    <footer className="py-8 text-center text-gray-600 bg-white/80 backdrop-blur border-t border-white/60 text-sm">
      <p>© 2025 DigitalCardOS — All rights reserved.</p>
      <div className="flex justify-center gap-4 mt-2">
        <a href="#" className="hover:text-blue-600 transition">
          Privacy
        </a>
        <a href="#" className="hover:text-blue-600 transition">
          Terms
        </a>
        <a href="#contact" className="hover:text-blue-600 transition">
          Contact
        </a>
      </div>
    </footer>
  );
}
