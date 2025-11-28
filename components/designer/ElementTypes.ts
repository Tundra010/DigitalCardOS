export type ElementType = "text" | "image" | "button" | "social" | "video" | "map";

export interface DesignerElement {
  id: number;
  type: ElementType;
  content?: string;
  x: number;
  y: number;
  color?: string;
}
