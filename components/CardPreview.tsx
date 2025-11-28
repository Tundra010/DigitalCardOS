"use client";

import Image from "next/image";

interface CardPreviewProps {
  cardData: Record<string, any>;
}

export default function CardPreview({ cardData }: CardPreviewProps) {
  return (
    <div className="flex justify-center">
      <div className={`card-preview ${cardData.theme}`}>
        {cardData.profile_image_url && (
          <Image
            src={cardData.profile_image_url}
            alt="Profile"
            width={96}
            height={96}
            className="w-24 h-24 rounded-full mx-auto mb-4 shadow-md object-cover border border-white/60"
          />
        )}

        <h2 className="card-name">{cardData.full_name}</h2>
        <p className="card-title">
          {cardData.title} — {cardData.company}
        </p>

        {cardData.logo_url && (
          <Image src={cardData.logo_url} alt="Logo" width={112} height={64} className="w-28 mx-auto mt-2 object-contain h-auto" />
        )}

        <div className="card-divider" />

        <p className="card-info">📞 {cardData.phone}</p>
        <p className="card-info">📧 {cardData.email}</p>
        <p className="card-info">🔗 {cardData.website}</p>

        <p className="card-bio mt-4">{cardData.bio}</p>
      </div>
    </div>
  );
}
