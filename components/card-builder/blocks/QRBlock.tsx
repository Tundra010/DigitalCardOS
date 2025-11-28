import QRCode from "react-qr-code";
import type { CardBlock } from "../blockTypes";

export default function QRBlock({ block, onClick }: { block: CardBlock; onClick?: () => void }) {
  const { username } = block.props;
  return (
    <div onClick={onClick} className="bg-white p-2 rounded-xl shadow border border-slate-200">
      <QRCode value={`https://clientconnect.app/card/${username || "username"}`} size={120} />
    </div>
  );
}
