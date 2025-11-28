import Image from "next/image";

export default function FrostHero() {
  return (
    <div className="relative w-full bg-gradient-to-br from-[#e9f3ff] via-[#f4faff] to-[#ffffff] py-24 px-6 flex justify-center items-center">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-5xl font-semibold text-[#0e1a2b] leading-tight">
            Share Your Brand
            <br />
            In One Tap.
          </h2>
          <p className="text-lg text-[#3c4b60] max-w-md">
            Build a premium digital business card with a frosted aesthetic, smart analytics, and instant QR + NFC
            sharing.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="px-6 py-3 rounded-2xl bg-[#3aaaff] text-white shadow-xl shadow-[#3aaaff]/40 hover:opacity-90 transition-all">
              Build Your Card
            </button>
            <button className="px-6 py-3 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/40 shadow-md hover:bg-white/80 transition-all">
              Live Demo
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="rounded-3xl p-6 w-80 bg-white/40 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-[#3aaaff]/70 shadow-lg">
                <Image src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe" className="object-cover" alt="Profile" fill sizes="96px" />
              </div>

              <h3 className="text-xl font-semibold text-[#0e1a2b] mt-4">Emily Carter</h3>
              <p className="text-[#4a5b73] text-sm">Auto Detailer</p>

              <div className="flex gap-2 mt-4">
                <button className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-lg border border-white/40 text-[#0e1a2b] text-sm hover:bg-white/80 transition-all">
                  Call
                </button>
                <button className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-lg border border-white/40 text-[#0e1a2b] text-sm hover:bg-white/80 transition-all">
                  Book
                </button>
                <button className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-lg border border-white/40 text-[#0e1a2b] text-sm hover:bg-white/80 transition-all">
                  Share
                </button>
              </div>

              <div className="mt-6 p-3 rounded-xl bg-white shadow-lg border border-white/50">
                <Image src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=demo" className="w-28 h-28" alt="QR code" width={140} height={140} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
