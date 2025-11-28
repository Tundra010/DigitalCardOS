export type BlockType = "text" | "image" | "video" | "social" | "gallery" | "qr" | "button";

export interface CardBlock<T = any> {
  id: string;
  type: BlockType;
  x: number;
  y: number;
  props: T;
}

export const blockDefaults: Record<BlockType, () => CardBlock> = {
  text: () => ({
    id: crypto.randomUUID(),
    type: "text",
    x: 40,
    y: 40,
    props: { text: "Your text", color: "#0f172a", size: 18, weight: "600" },
  }),
  image: () => ({
    id: crypto.randomUUID(),
    type: "image",
    x: 40,
    y: 120,
    props: { src: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400", width: 140, height: 140 },
  }),
  video: () => ({
    id: crypto.randomUUID(),
    type: "video",
    x: 40,
    y: 280,
    props: { url: "https://www.w3schools.com/html/mov_bbb.mp4", width: 260, autoplay: false },
  }),
  social: () => ({
    id: crypto.randomUUID(),
    type: "social",
    x: 40,
    y: 480,
    props: { links: [{ platform: "linkedin", url: "https://linkedin.com" }, { platform: "website", url: "https://example.com" }] },
  }),
  gallery: () => ({
    id: crypto.randomUUID(),
    type: "gallery",
    x: 40,
    y: 360,
    props: {
      images: [
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300",
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300",
      ],
    },
  }),
  qr: () => ({
    id: crypto.randomUUID(),
    type: "qr",
    x: 260,
    y: 40,
    props: { username: "your-card" },
  }),
  button: () => ({
    id: crypto.randomUUID(),
    type: "button",
    x: 200,
    y: 200,
    props: { label: "Call to Action", href: "https://clientconnect.app", background: "#2563eb", color: "#ffffff" },
  }),
};
