export default function GlowBG() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-blue-300/50 to-cyan-300/40 rounded-full blur-[180px]" />

      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-white/20 to-blue-200/30 rounded-full blur-[150px]" />
    </div>
  );
}
