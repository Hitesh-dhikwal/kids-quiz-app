// -----------------------------
// src/components/ScoreBadge.jsx
// -----------------------------
export default function ScoreBadge({ score }) {
  return (
    <div className="bg-white/70 backdrop-blur rounded-full px-4 py-2 shadow-md flex items-center gap-3">
      <div className="text-xl">🏆</div>
      <div className="text-sm sm:text-base">Score</div>
      <div className="font-bold text-lg">{score}</div>
    </div>
  );
}