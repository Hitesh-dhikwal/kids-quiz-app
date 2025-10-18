// -----------------------------
// src/components/QuizHeader.jsx
// -----------------------------
import ScoreBadge from './ScoreBadge';
export default function QuizHeader({ score }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-4">
        <div>
          <div className="text-2xl font-extrabold leading-tight">Quiz Fun Adventure</div>
          <div className="text-xs text-slate-700">For curious kids (ages 5–10)</div>
        </div>
      </div>
      <ScoreBadge score={score} />
    </div>
  );
}
