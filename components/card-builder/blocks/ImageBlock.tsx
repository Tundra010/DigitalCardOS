import Image from "next/image";
import type { CardBlock } from "../blockTypes";

export default function ImageBlock({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const { src, width, height, radius } = block.props;
  return (
    <div onClick={onClick}>
      <Image
        src={src || "/placeholder-image.png"}
        alt="Card Image"
        width={width || 140}
        height={height || 140}
        className="shadow-md"
        style={{ borderRadius: radius || 16 }}
      />
    </div>
  );
}
