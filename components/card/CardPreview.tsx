import { Globe, Mail, Phone } from "lucide-react";

interface CardPreviewProps {
  data: {
    name?: string;
    title?: string;
    company?: string;
    bio?: string;
    phone?: string;
    email?: string;
    website?: string;
    username?: string;
    themeColor?: string;
    socialLinks?: { platform: string; url: string }[];
  };
}

export default function CardPreview({ data }: CardPreviewProps) {
  const borderColor = data.themeColor || "#0061ff";

  return (
    <div className="max-w-sm w-full p-6 rounded-2xl shadow-xl bg-white/70 backdrop-blur-xl border" style={{ borderColor }}>
      <h2 className="text-2xl font-bold">{data.name || "Your Name"}</h2>
      <p className="text-gray-600">{data.title || "Your Role"}</p>
      <p className="font-medium text-gray-700 mb-3">{data.company}</p>

      <p className="text-gray-600 text-sm mb-4">{data.bio}</p>

      <div className="space-y-2 text-sm mb-4">
        {data.phone && (
          <p className="flex items-center gap-2">
            <Phone size={16} /> {data.phone}
          </p>
        )}
        {data.email && (
          <p className="flex items-center gap-2">
            <Mail size={16} /> {data.email}
          </p>
        )}
        {data.website && (
          <p className="flex items-center gap-2">
            <Globe size={16} /> {data.website}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {data.socialLinks?.map((link, i) => (
          <a key={`${link.platform}-${i}`} href={link.url} target="_blank" rel="noreferrer" className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full hover:opacity-90">
            {link.platform}
          </a>
        ))}
      </div>

      {data.username && (
        <div className="mt-6">
          <a href={`/api/export-vcard/${data.username}`} className="px-3 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-900">
            Save to Contacts
          </a>
        </div>
      )}
    </div>
  );
}
