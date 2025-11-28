import { useCallback, useRef } from "react";
import type { DragEvent } from "react";
import type { CardBlock } from "./blockTypes";
import { blockDefaults, BlockType } from "./blockTypes";
import CardBlockRenderer from "./CardBlockRenderer";

interface CanvasProps {
  elements: CardBlock[];
  setElements: (updater: (prev: CardBlock[]) => CardBlock[]) => void | CardBlock[];
  selected?: string | null;
  setSelected?: (id: string | null) => void;
}

export default function Canvas({ elements, setElements, selected, setSelected }: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const blockType = e.dataTransfer.getData("blockType") as BlockType;
      const createBlock = blockDefaults[blockType];
      if (!createBlock) return;

      const rect = canvasRef.current?.getBoundingClientRect();
      const dropX = e.clientX - (rect?.left || 0);
      const dropY = e.clientY - (rect?.top || 0);

      const newBlock = { ...createBlock(), x: dropX - 40, y: dropY - 40 };
      setElements((prev) => [...prev, newBlock]);
    },
    [setElements]
  );

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <div className="flex flex-col items-center flex-1 py-6 overflow-auto">
      <div
        ref={canvasRef}
        className="relative w-[420px] h-[760px] bg-white shadow-2xl rounded-[28px] border border-slate-200"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {elements.map((block) => (
          <div
            key={block.id}
            className={`absolute cursor-pointer ${selected === block.id ? "ring-2 ring-blue-500" : ""}`}
            style={{ top: block.y, left: block.x }}
            onClick={(e) => {
              e.stopPropagation();
              setSelected?.(block.id);
            }}
          >
            <CardBlockRenderer block={block} />
          </div>
        ))}
      </div>
      {!elements.length && <p className="text-sm text-slate-500 mt-4">Drag elements onto the canvas to start designing.</p>}
    </div>
  );
}
