export default function FrostCard({ children, className = "" }) {
  return (
    <div className={`p-8 rounded-3xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-xl ${className}`}>
      {children}
    </div>
  );
}
