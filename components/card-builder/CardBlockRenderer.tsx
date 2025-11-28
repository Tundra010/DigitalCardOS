import type { CardBlock } from "./blockTypes";
import TextBlock from "./blocks/TextBlock";
import ImageBlock from "./blocks/ImageBlock";
import VideoBlock from "./blocks/VideoBlock";
import SocialBlock from "./blocks/SocialBlock";
import GalleryBlock from "./blocks/GalleryBlock";
import ButtonBlock from "./blocks/ButtonBlock";
import QRBlock from "./blocks/QRBlock";

export default function CardBlockRenderer({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const baseProps = { block, onClick };

  switch (block.type) {
    case "text":
      return <TextBlock {...baseProps} />;
    case "image":
      return <ImageBlock {...baseProps} />;
    case "video":
      return <VideoBlock {...baseProps} />;
    case "social":
      return <SocialBlock {...baseProps} />;
    case "gallery":
      return <GalleryBlock {...baseProps} />;
    case "button":
      return <ButtonBlock {...baseProps} />;
    case "qr":
      return <QRBlock {...baseProps} />;
    default:
      return null;
  }
}
