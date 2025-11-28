import Image from "next/image";
import type { CardBlock } from "../blockTypes";

export default function GalleryBlock({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const { images } = block.props as { images: string[] };
  return (
    <div onClick={onClick} className="w-[260px]">
      <div className="flex gap-3 overflow-x-auto pb-1">
        {images?.map((img, idx) => (
          <Image key={idx} src={img} alt={`Photo ${idx}`} width={140} height={140} className="rounded-xl shadow" />
        ))}
      </div>
    </div>
  );
}
