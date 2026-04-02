// frontend/src/components/Header.jsx
import React from 'react';

const Header = ({ historyCount, onToggleHistory }) => {
  return (
    <header className="relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-purple-600 
                            rounded-2xl flex items-center justify-center shadow-lg 
                            shadow-primary-500/25 animate-float">
              <span className="text-xl">⚡</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold gradient-text">
                AI Code Assistant
              </h1>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Generate • Fix • Explain • Optimize • Convert • Review • Test • Ask
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleHistory}
              className="btn-secondary flex items-center gap-2 text-sm py-2 px-3"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="hidden sm:inline">History</span>
              {historyCount > 0 && (
                <span className="bg-primary-500 text-white text-[10px] rounded-full 
                                 w-5 h-5 flex items-center justify-center font-bold">
                  {historyCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;