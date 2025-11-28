"use client";

interface SocialLink {
  platform: string;
  url: string;
}

interface SocialLinksEditorProps {
  socialLinks: SocialLink[];
  setSocialLinks: (links: SocialLink[]) => void;
}

export default function SocialLinksEditor({ socialLinks, setSocialLinks }: SocialLinksEditorProps) {
  const handleChange = (index: number, field: keyof SocialLink, value: string) => {
    const updated = [...socialLinks];
    updated[index] = { ...updated[index], [field]: value };
    setSocialLinks(updated);
  };

  const addLink = () => setSocialLinks([...socialLinks, { platform: "", url: "" }]);
  const removeLink = (index: number) => setSocialLinks(socialLinks.filter((_, i) => i !== index));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Social Links</h2>
        <button type="button" onClick={addLink} className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg shadow hover:shadow-md transition">
          + Add Link
        </button>
      </div>

      {socialLinks.map((link, index) => (
        <div key={index} className="flex gap-3 items-center">
          <input
            type="text"
            placeholder="Platform"
            value={link.platform}
            onChange={(e) => handleChange(index, "platform", e.target.value)}
            className="flex-1 p-3 border rounded-lg bg-white/70"
          />
          <input
            type="url"
            placeholder="URL"
            value={link.url}
            onChange={(e) => handleChange(index, "url", e.target.value)}
            className="flex-[2] p-3 border rounded-lg bg-white/70"
          />
          <button type="button" onClick={() => removeLink(index)} className="text-sm text-red-500">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
