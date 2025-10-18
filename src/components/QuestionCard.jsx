
// -----------------------------
// src/components/QuestionCard.jsx
// -----------------------------
import { motion } from 'framer-motion';
export default function QuestionCard({ q, index, total, selected, feedback, onChoose, onHint, showHint, onRestart, onShuffle }) {
  return (
    <motion.div
      key={q.id}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-2xl p-5 shadow-inner"
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-600">Category: {q.category}</div>
          <h3 className="text-xl font-bold mt-2">{q.question}</h3>
        </div>
        <div className="text-sm text-slate-500">Q {index + 1} / {total}</div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.choices.map((c, ci) => {
          const isCorrect = ci === q.answerIndex;
          const isSelected = ci === selected;
          const showCorrect = feedback === 'correct' && isSelected;
          const showWrong = feedback === 'wrong' && isSelected;
          let base = 'p-3 rounded-lg text-left font-medium shadow-md border-2 border-transparent hover:scale-[1.01] transition-all cursor-pointer select-none';
          if (showCorrect) base += ' bg-emerald-200 border-emerald-500';
          if (showWrong) base += ' bg-rose-100 border-rose-500';
          return (
            <motion.button key={ci} onClick={() => onChoose(ci)} whileTap={{ scale: 0.98 }} disabled={selected !== null} className={base}>
              <div className="flex items-center gap-3">
                <div className="text-2xl">{isSelected ? (feedback === 'correct' ? '✅' : feedback === 'wrong' ? '❌' : '👉') : '🎯'}</div>
                <div className="flex-1">{c}</div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onHint} className="px-3 py-1 rounded-md bg-white/60 shadow-sm text-sm">💡 Hint</button>
          {showHint && <div className="text-sm text-slate-700">{q.hint}</div>}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onShuffle} className="px-3 py-1 rounded-md bg-white/60 shadow-sm text-sm">🔀 Shuffle</button>
          <button onClick={onRestart} className="px-3 py-1 rounded-md bg-white/60 shadow-sm text-sm">🔁 Restart</button>
        </div>
      </div>
      <div className="mt-3 text-xs text-slate-500">Tip: Tap a choice to answer — friendly sounds and colors will show if you’re right!</div>
    </motion.div>
  );
}
