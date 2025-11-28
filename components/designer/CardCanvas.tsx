"use client";

import Draggable from "react-draggable";
import Image from "next/image";
import { DesignerElement } from "./ElementTypes";

interface CardCanvasProps {
  elements: DesignerElement[];
  setElements: React.Dispatch<React.SetStateAction<DesignerElement[]>>;
  setSelectedElement: (el: DesignerElement | null) => void;
}

export default function CardCanvas({ elements, setElements, setSelectedElement }: CardCanvasProps) {
  function updatePosition(id: number, x: number, y: number) {
    setElements((prev) => prev.map((el) => (el.id === id ? { ...el, x, y } : el)));
  }

  return (
    <div className="flex-1 p-8 flex justify-center items-center bg-gray-100 overflow-auto">
      <div className="relative w-[380px] h-[600px] bg-white shadow-lg rounded-2xl p-4">
        {elements.map((el) => (
          <Draggable key={el.id} defaultPosition={{ x: el.x, y: el.y }} onStop={(_e, data) => updatePosition(el.id, data.x, data.y)}>
            <div
              className="absolute cursor-move border rounded-md p-2 bg-white shadow-sm"
              onClick={() => setSelectedElement(el)}
              style={el.color ? { color: el.color, borderColor: el.color } : undefined}
            >
              {el.type === "text" && <p>{el.content}</p>}
              {el.type === "image" && (
                <Image src="/placeholder-img.png" alt="Profile" width={96} height={96} className="w-24 h-24 rounded-full object-cover" />
              )}
              {el.type === "button" && <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">{el.content}</button>}
              {el.type === "video" && <div className="w-48 h-28 bg-black text-white flex justify-center items-center">Video</div>}
              {el.type === "map" && <div className="w-48 h-28 bg-gray-300 flex justify-center items-center">Map Location</div>}
              {el.type === "social" && <div className="flex gap-2 text-blue-600 text-sm">FB IG LN</div>}
            </div>
          </Draggable>
        ))}
      </div>
    </div>
  );
}
