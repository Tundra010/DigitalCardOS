import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-24 pb-32 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-6xl font-bold leading-tight text-gray-900">
            Your Business,
            <br /> In One Tap.
          </h1>

          <p className="text-lg mt-6 text-gray-700">
            Share your brand instantly. Add to Wallet. Save to Contacts. Book. Call. Chat. A business card that works
            24/7.
          </p>

          <div className="flex gap-4 mt-10">
            <Link href="/signup" className="btn-primary">
              Build Your Card
            </Link>
            <Link href="#demo" className="btn-secondary">
              Try Live Demo
            </Link>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl shadow-xl w-full max-w-sm mx-auto">
          <div className="flex flex-col items-center">
            <div className="relative w-24 h-24 rounded-full border-4 border-brand-dark overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
                className="object-cover"
                alt="Profile"
                fill
                sizes="96px"
              />
            </div>

            <h3 className="text-xl font-semibold mt-4">Emily Carter</h3>
            <p className="text-gray-500">Auto Detailer</p>

            <div className="flex gap-2 mt-6">
              <button className="glass px-4 py-2 rounded-xl">Call</button>
              <button className="glass px-4 py-2 rounded-xl">Book</button>
              <button className="glass px-4 py-2 rounded-xl">Services</button>
            </div>

            <div className="mt-8 bg-white p-4 rounded-xl shadow">
              <Image src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=demo" className="w-28 h-28" alt="QR code" width={140} height={140} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
