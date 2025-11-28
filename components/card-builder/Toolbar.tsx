interface ToolbarProps {
  onUndo?: () => void;
  onRedo?: () => void;
  onReset?: () => void;
  mobilePreview?: boolean;
  setMobilePreview?: (val: boolean) => void;
}

export default function Toolbar({ onUndo, onRedo, onReset, mobilePreview, setMobilePreview }: ToolbarProps) {
  return (
    <div className="flex items-center gap-2 p-3 bg-white border-b border-slate-200">
      <button onClick={onUndo} className="px-3 py-1.5 rounded border text-sm bg-slate-50 hover:bg-slate-100">
        Undo
      </button>
      <button onClick={onRedo} className="px-3 py-1.5 rounded border text-sm bg-slate-50 hover:bg-slate-100">
        Redo
      </button>
      <button onClick={onReset} className="px-3 py-1.5 rounded border text-sm bg-slate-50 hover:bg-slate-100">
        Reset
      </button>
      <div className="ml-auto flex items-center gap-2">
        <label className="text-sm text-slate-600">Mobile preview</label>
        <input type="checkbox" checked={mobilePreview} onChange={(e) => setMobilePreview?.(e.target.checked)} />
      </div>
    </div>
  );
}
