export type BuilderElementType =
  | "text"
  | "image"
  | "button"
  | "video"
  | "gallery"
  | "map"
  | "qr"
  | "divider"
  | "spacer"
  | "social";

export interface BaseElement {
  id: string;
  type: BuilderElementType;
  label: string;
  styles?: {
    color?: string;
    background?: string;
    align?: "left" | "center" | "right";
    fontSize?: number;
    padding?: number;
  };
}

export interface TextElement extends BaseElement {
  type: "text";
  content: string;
}

export interface ImageElement extends BaseElement {
  type: "image";
  url: string;
  shape?: "circle" | "rounded" | "square";
}

export interface ButtonElement extends BaseElement {
  type: "button";
  text: string;
  href: string;
  variant?: "primary" | "outline" | "ghost";
}

export interface VideoElement extends BaseElement {
  type: "video";
  url: string;
  autoplay?: boolean;
  mute?: boolean;
  loop?: boolean;
}

export interface GalleryElement extends BaseElement {
  type: "gallery";
  images: string[];
}

export interface MapElement extends BaseElement {
  type: "map";
  address: string;
  lat?: number;
  lng?: number;
}

export interface QRElement extends BaseElement {
  type: "qr";
  value: string;
}

export interface DividerElement extends BaseElement {
  type: "divider";
}

export interface SpacerElement extends BaseElement {
  type: "spacer";
  height?: number;
}

export interface SocialElement extends BaseElement {
  type: "social";
  links: { label: string; url: string; icon?: string }[];
}

export type BuilderElement =
  | TextElement
  | ImageElement
  | ButtonElement
  | VideoElement
  | GalleryElement
  | MapElement
  | QRElement
  | DividerElement
  | SpacerElement
  | SocialElement;

const generateId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `el-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const defaultElementFactory: Record<BuilderElementType, () => BuilderElement> = {
  text: () => ({
    id: generateId(),
    type: "text",
    label: "Text",
    content: "Your text here",
    styles: { fontSize: 18, color: "#0f172a", align: "left" },
  }),
  image: () => ({
    id: generateId(),
    type: "image",
    label: "Image",
    url: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=600",
    shape: "rounded",
  }),
  button: () => ({
    id: generateId(),
    type: "button",
    label: "Button",
    text: "Call to Action",
    href: "https://example.com",
    variant: "primary",
    styles: { background: "#2563eb", color: "#ffffff", align: "center", padding: 12 },
  }),
  video: () => ({
    id: generateId(),
    type: "video",
    label: "Video",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    autoplay: true,
    loop: false,
    mute: true,
  }),
  gallery: () => ({
    id: generateId(),
    type: "gallery",
    label: "Gallery",
    images: [
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600",
    ],
  }),
  map: () => ({
    id: generateId(),
    type: "map",
    label: "Map",
    address: "123 Market St, San Francisco, CA",
    lat: 37.7749,
    lng: -122.4194,
  }),
  qr: () => ({
    id: generateId(),
    type: "qr",
    label: "QR Code",
    value: "https://clientconnect.app",
  }),
  divider: () => ({
    id: generateId(),
    type: "divider",
    label: "Divider",
    styles: { background: "#e2e8f0" },
  }),
  spacer: () => ({
    id: generateId(),
    type: "spacer",
    label: "Spacer",
    height: 16,
  }),
  social: () => ({
    id: generateId(),
    type: "social",
    label: "Social Links",
    links: [
      { label: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
      { label: "Website", url: "https://clientconnect.app", icon: "link" },
    ],
  }),
};
