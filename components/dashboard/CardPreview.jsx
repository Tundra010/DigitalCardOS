import Image from "next/image";

export default function CardPreview() {
  return (
    <div className="nm-box p-6 w-full max-w-sm">
      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24 rounded-full nm-inset overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
            className="object-cover"
            alt="Profile"
            fill
            sizes="96px"
          />
        </div>

        <h3 className="text-xl mt-4 text-gray-700 font-semibold">Emily Carter</h3>
        <p className="text-gray-500">Auto Detailer</p>

        <div className="grid grid-cols-3 gap-3 mt-4">
          <button className="nm-btn text-gray-700">Call</button>
          <button className="nm-btn text-gray-700">Book</button>
          <button className="nm-btn text-gray-700">Share</button>
        </div>

        <div className="mt-4 nm-inset p-4">
          <Image src="https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=test" className="w-28 h-28" alt="QR code" width={130} height={130} />
        </div>
      </div>
    </div>
  );
}
