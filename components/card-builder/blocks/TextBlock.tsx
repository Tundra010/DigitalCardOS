import type { CardBlock } from "../blockTypes";

export default function TextBlock({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const { text, color, size, weight } = block.props;
  return (
    <div onClick={onClick} style={{ color: color || "#0f172a", fontSize: size || 18, fontWeight: weight || 500 }} className="leading-snug select-none">
      {text}
    </div>
  );
}
