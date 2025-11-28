"use client";

import { ReactNode } from "react";
import Draggable, { DraggableEventHandler } from "react-draggable";

interface DraggableItemProps {
  defaultPosition: { x: number; y: number };
  onStop: DraggableEventHandler;
  children: ReactNode;
}

export default function DraggableItem({ defaultPosition, onStop, children }: DraggableItemProps) {
  return (
    <Draggable defaultPosition={defaultPosition} onStop={onStop}>
      <div className="absolute cursor-move">{children}</div>
    </Draggable>
  );
}
