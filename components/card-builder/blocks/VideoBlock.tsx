import type { CardBlock } from "../blockTypes";

export default function VideoBlock({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const { url, width, autoplay } = block.props;
  return (
    <div onClick={onClick}>
      <video src={url} controls width={width || 260} autoPlay={autoplay} className="rounded-xl shadow-lg" />
    </div>
  );
}
