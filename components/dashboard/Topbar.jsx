import Image from "next/image";

export default function Topbar({ user }) {
  return (
    <div className="w-full nm-box p-4 flex justify-between items-center">
      <h2 className="text-xl font-medium text-gray-700">Welcome back 👋</h2>

      <div className="flex gap-3 items-center nm-btn px-4 py-2">
        <Image src={user?.avatar || "https://i.pravatar.cc/80"} className="w-10 h-10 rounded-full" alt="User avatar" width={40} height={40} />
        <span className="text-gray-700">{user?.email || "User"}</span>
      </div>
    </div>
  );
}
