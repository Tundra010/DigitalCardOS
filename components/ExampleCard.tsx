import Image from "next/image";

export default function ExampleCard() {
  return (
    <div className="max-w-sm mx-auto bg-white border border-gray-200 shadow-xl rounded-2xl p-8 text-center hover:shadow-2xl transition-all">
      <Image
        src="/emily.jpg"
        alt="Emily Carter"
        width={112}
        height={112}
        className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
      />

      <h3 className="text-2xl font-semibold text-[#0B0F19] mt-4">Emily Carter</h3>
      <p className="text-gray-500 text-lg">Product Designer • San Francisco</p>

      <div className="mt-6 space-y-2 text-gray-600">
        <p>
          <strong>Email:</strong> emily@company.com
        </p>
        <p>
          <strong>Phone:</strong> (555) 123-4567
        </p>
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <a className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#0EA5E9] text-white shadow-lg">Portfolio</a>
        <a className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700">LinkedIn</a>
      </div>
    </div>
  );
}
