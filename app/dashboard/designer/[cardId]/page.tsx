"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import Canvas from "@/components/card-builder/Canvas";
import ElementSidebar from "@/components/card-builder/ElementSidebar";
import Toolbar from "@/components/card-builder/Toolbar";
import LivePreview from "@/components/card-builder/LivePreview";
import { CardBlock } from "@/components/card-builder/blockTypes";
import { blockDefaults } from "@/components/card-builder/blockTypes";
import SaveToWallet from "@/components/card-builder/SaveToWallet";

export default function DesignerPage({ params }: { params: { cardId: string } }) {
  const { cardId } = params;
  const [elements, setElements] = useState<CardBlock[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [undoStack, setUndoStack] = useState<CardBlock[][]>([]);
  const [redoStack, setRedoStack] = useState<CardBlock[][]>([]);

  useEffect(() => {
    async function fetchCardLayout() {
      const { data } = await supabase.from("card_layouts").select("elements").eq("card_id", cardId).single();
      if (data?.elements) {
        setElements(data.elements as CardBlock[]);
      } else {
        setElements([blockDefaults.text(), blockDefaults.button()]);
      }
    }
    fetchCardLayout();
  }, [cardId]);

  const updateElements = (updater: (prev: CardBlock[]) => CardBlock[]) => {
    setUndoStack((prev) => [...prev, elements]);
    setRedoStack([]);
    setElements((prev) => updater(prev));
  };

  const handleUndo = () => {
    if (!undoStack.length) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, prev.length - 1));
    setRedoStack((prev) => [...prev, elements]);
    setElements(previous);
  };

  const handleRedo = () => {
    if (!redoStack.length) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, prev.length - 1));
    setUndoStack((prev) => [...prev, elements]);
    setElements(next);
  };

  const handleReset = () => {
    updateElements(() => []);
    setSelectedId(null);
  };

  const handleSave = async () => {
    const { error } = await supabase.from("card_layouts").upsert({ card_id: cardId, elements });
    if (error) {
      alert("Failed to save layout.");
      return;
    }
    alert("Card saved!");
  };

  const blocksCount = useMemo(() => `${elements.length} blocks`, [elements.length]);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Toolbar onUndo={handleUndo} onRedo={handleRedo} onReset={handleReset} />
      <div className="flex flex-1 overflow-hidden">
        <ElementSidebar />
        <Canvas elements={elements} setElements={updateElements} selected={selectedId} setSelected={setSelectedId} />
        <div className="w-96 bg-white border-l border-slate-200 p-4 space-y-4 overflow-y-auto">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Inspector</h3>
              <p className="text-xs text-slate-500">{blocksCount}</p>
            </div>
            <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
              Save
            </button>
          </div>
          <LivePreview elements={elements} />
          <SaveToWallet cardId={cardId} />
        </div>
      </div>
    </div>
  );
}
