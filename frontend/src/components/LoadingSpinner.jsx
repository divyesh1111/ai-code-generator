// frontend/src/components/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[300px]">
      {/* Animated dots */}
      <div className="flex gap-2 mb-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-4 h-4 bg-primary-500 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">
        Generating Your Code
      </h3>
      <p className="text-gray-400 text-sm text-center max-w-sm">
        The AI is analyzing your requirements and writing clean, 
        production-ready code...
      </p>

      {/* Progress bar animation */}
      <div className="w-64 h-1.5 bg-white/10 rounded-full mt-6 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary-500 to-purple-500 
                        rounded-full animate-pulse"
             style={{ width: '70%' }} />
      </div>
    </div>
  );
};

export default LoadingSpinner;