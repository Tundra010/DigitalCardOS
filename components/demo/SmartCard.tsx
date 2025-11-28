"use client";

import Image from "next/image";
import { Calendar, Globe, Instagram, Mail, MessageCircle, Phone } from "lucide-react";

type CardData = {
  name?: string;
  full_name?: string;
  title?: string;
  company?: string;
  bio?: string;
  phone?: string;
  email?: string;
  website?: string;
  instagram?: string;
  bookingLink?: string;
  profile?: string;
  profile_image_url?: string;
  previewImage?: string;
  logo?: string;
};

const DEFAULT_PROFILE =
  "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=600&q=60";

export function SmartCard({ data }: { data: CardData }) {
  const name = data.name || data.full_name || "Sample Name";
  const title = data.title || "Role";
  const company = data.company || "";
  const bio = data.bio || "A short bio or tagline can live here to introduce the card owner.";
  const profileSrc = data.profile || data.profile_image_url || data.previewImage || DEFAULT_PROFILE;
  const logoSrc = data.logo || "/logo.svg";

  return (
    <div className="w-full bg-white/70 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-2xl overflow-hidden text-center">
      {/* Banner */}
      <div className="h-24 bg-gradient-to-r from-blue-600 to-blue-400 flex items-center justify-center">
        <div className="relative h-12 w-28">
          <Image src={logoSrc} alt="Brand logo" fill className="object-contain" />
        </div>
      </div>

      {/* Profile */}
      <div className="relative -mt-10 w-24 h-24 rounded-full mx-auto border-4 border-white/80 shadow-lg overflow-hidden">
        <Image src={profileSrc} alt={name} fill className="object-cover" sizes="96px" />
      </div>

      <h3 className="text-xl font-semibold mt-3 text-gray-900">{name}</h3>
      <p className="text-gray-600">{title}</p>
      {company && <p className="text-gray-500 text-xs">{company}</p>}

      <p className="mt-3 text-gray-600 text-sm px-6">{bio}</p>

      {/* Action buttons */}
      <div className="grid grid-cols-3 gap-2 p-6 text-sm">
        <ActionButton label="Call" icon={<Phone size={18} />} link={data.phone ? `tel:${data.phone}` : undefined} />
        <ActionButton label="Chat" icon={<MessageCircle size={18} />} link={data.phone ? `https://wa.me/${data.phone}` : undefined} />
        <ActionButton label="Book" icon={<Calendar size={18} />} link={data.bookingLink} />
        <ActionButton label="Website" icon={<Globe size={18} />} link={data.website} />
        <ActionButton label="Social" icon={<Instagram size={18} />} link={data.instagram} />
        <ActionButton
          label="Email"
          icon={<Mail size={18} />}
          link={data.email ? `mailto:${data.email}?subject=Inquiry` : undefined}
        />
      </div>

      {/* QR Footer */}
      <div className="bg-gray-50 p-6">
        <Image
          src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=digitalcardos-demo"
          alt="QR code"
          width={96}
          height={96}
          className="w-20 mx-auto opacity-90"
        />
        <p className="text-xs text-gray-500 mt-2">Scan to view full card</p>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, link }: { icon: React.ReactNode; label: string; link?: string }) {
  if (!link) return null;

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="flex flex-col items-center p-3 bg-white/70 backdrop-blur rounded-lg shadow-sm hover:shadow-md transition"
    >
      {icon}
      <span className="text-xs mt-1">{label}</span>
    </a>
  );
}
