import Image from "next/image";
import type { CardBlock } from "../blockTypes";

export default function SocialBlock({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const { links } = block.props as { links: { platform: string; url: string }[] };

  return (
    <div onClick={onClick} className="flex gap-2">
      {links?.map((link, idx) => (
        <a key={idx} href={link.url} target="_blank" rel="noreferrer" className="p-2 bg-white rounded-full shadow border border-slate-200">
          <Image src={`/icons/${link.platform}.svg`} alt={link.platform} width={28} height={28} />
        </a>
      ))}
    </div>
  );
}
