import React, { useEffect, useState } from 'react';

export default function ScoreRing({ score = 91, size = 130, strokeWidth = 10, label = "Campaign Score", showGrade = true }) {
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (currentScore / 100) * circumference;

  // Grade calculation
  const getGrade = (s) => {
    if (s >= 93) return { letter: 'A+', text: 'Exceptional', color: 'text-emerald-700' };
    if (s >= 88) return { letter: 'A', text: 'Strong Foundation', color: 'text-emerald-700' };
    if (s >= 80) return { letter: 'B+', text: 'Good Ready', color: 'text-sky-700' };
    if (s >= 70) return { letter: 'B', text: 'Moderate', color: 'text-amber-700' };
    return { letter: 'C', text: 'Needs Work', color: 'text-rose-700' };
  };

  const grade = getGrade(score);

  return (
    <div className="flex items-center gap-4">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90 transform" viewBox={`0 0 ${size} ${size}`}>
          {/* Background circle track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-slate-200"
          />
          {/* Animated gradient progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#score-gradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center text score */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-baseline gap-0.5">
            {currentScore}
            <span className="text-xs font-medium text-slate-400">/100</span>
          </span>
          {showGrade && (
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 ${grade.color}`}>
              Grade {grade.letter}
            </span>
          )}
        </div>
      </div>

      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse inline-block" />
          {label}
        </span>
        <h4 className="text-lg font-bold text-slate-900 mt-0.5">{grade.text}</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
          {score >= 90
            ? "High alignment across objective, audience, and creative hook."
            : "Solid campaign plan with clear optimization paths."}
        </p>
      </div>
    </div>
  );
}
