// frontend/src/components/LoadingSpinner.jsx
import React from 'react';
import { getModeById } from '../utils/api';

const LoadingSpinner = ({ mode = 'generate' }) => {
  const currentMode = getModeById(mode);

  const messages = {
    generate: 'Generating your code...',
    fix: 'Analyzing and fixing errors...',
    explain: 'Analyzing the code...',
    optimize: 'Optimizing for performance...',
    convert: 'Converting to target language...',
    review: 'Reviewing code quality...',
    document: 'Adding documentation...',
    test: 'Generating test cases...',
    ask: 'Thinking about your question...',
  };

  return (
    <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[350px]">
      {/* Animated icon */}
      <div className="relative mb-6">
        <div className="text-5xl animate-bounce">{currentMode.icon}</div>
        <div className={`absolute inset-0 rounded-full blur-2xl opacity-20 
                         bg-gradient-to-r ${currentMode.color}`} />
      </div>

      {/* Dots */}
      <div className="flex gap-1.5 mb-4">
        {[0, 1, 2].map((i) => (
          <div key={i}
               className={`w-2.5 h-2.5 rounded-full animate-bounce bg-gradient-to-r ${currentMode.color}`}
               style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>

      <h3 className="text-lg font-semibold text-white mb-1">
        {messages[mode] || 'Processing...'}
      </h3>
      <p className="text-gray-500 text-xs">This usually takes 3-10 seconds</p>

      {/* Progress bar */}
      <div className="w-48 h-1 bg-white/10 rounded-full mt-5 overflow-hidden">
        <div className={`h-full rounded-full animate-pulse bg-gradient-to-r ${currentMode.color}`}
             style={{ width: '65%' }} />
      </div>
    </div>
  );
};

export default LoadingSpinner;