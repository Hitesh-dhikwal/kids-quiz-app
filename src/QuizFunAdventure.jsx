// -----------------------------
// src/QuizFunAdventure.jsx
// -----------------------------
import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { QUESTIONS } from './data/questions';
import { playTone } from './utils/playtone';
import QuizHeader from './components/QuizHeader';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';

export default function QuizFunAdventure() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [shuffled, setShuffled] = useState(shuffleArray(QUESTIONS));
  const [gameOver, setGameOver] = useState(false);

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  useEffect(() => { if (index >= shuffled.length) setGameOver(true); }, [index, shuffled.length]);

  function handleChoose(choiceIndex) {
    if (selected !== null) return;
    setSelected(choiceIndex);
    const correct = shuffled[index].answerIndex === choiceIndex;
    if (correct) { setScore((s) => s + 10); setFeedback('correct'); playTone('success'); }
    else { setFeedback('wrong'); playTone('fail'); }
    setTimeout(() => { setSelected(null); setFeedback(null); setShowHint(false); setIndex((i) => i + 1); }, 1300);
  }

  function handleRestart() { setShuffled(shuffleArray(QUESTIONS)); setIndex(0); setScore(0); setGameOver(false); setSelected(null); setFeedback(null); playTone('click'); }

  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-sky-300 to-indigo-400">
        <div className="max-w-md w-full bg-white/80 rounded-2xl p-6 shadow-2xl text-center">
          <h2 className="text-2xl font-extrabold">Game Over! 🎉</h2>
          <p className="mt-3">You scored <span className="font-bold">{score}</span> points.</p>
          <button onClick={handleRestart} className="mt-5 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 shadow">Play Again</button>
        </div>
      </div>
    );
  }

  const q = shuffled[index];
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-sky-200 to-lime-200 p-6">
  <div className="max-w-3xl w-full bg-white/70 rounded-3xl shadow-2xl backdrop-blur-lg border border-white/40 p-8 relative overflow-hidden">

    {/* Floating decorations */}
    <div className="absolute -top-6 -left-6 text-5xl animate-bounce">☁️</div>

    <QuizHeader score={score} />
    <div className="mt-4 mb-6">
      <ProgressBar value={index} max={shuffled.length} />
    </div>

    <AnimatePresence mode="wait">
      <QuestionCard
        key={q.id}
        q={q}
        index={index}
        total={shuffled.length}
        selected={selected}
        feedback={feedback}
        onChoose={handleChoose}
        onHint={() => { setShowHint(!showHint); playTone('click'); }}
        showHint={showHint}
        onRestart={handleRestart}
        onShuffle={() => { setShuffled(shuffleArray(QUESTIONS)); setIndex(0); setScore(0); playTone('click'); }}
      />
    </AnimatePresence>
  </div>
</div>

  );
}
