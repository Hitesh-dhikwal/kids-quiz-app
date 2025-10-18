
// -----------------------------
// src/components/ProgressBar.jsx
// -----------------------------
export default function ProgressBar({ value, max }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="w-full bg-white/30 rounded-full h-3">
      <div
        className="h-3 rounded-full transition-all"
        style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#f59e0b,#ef4444)' }}
      />
    </div>
  );
}
