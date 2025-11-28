import type { CardBlock } from "../blockTypes";

export default function ButtonBlock({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const { label, href, background, color } = block.props;
  return (
    <a
      href={href}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      className="inline-flex px-4 py-2 rounded-lg shadow font-medium"
      style={{ background: background || "#2563eb", color: color || "#ffffff" }}
    >
      {label || "Button"}
    </a>
  );
}
