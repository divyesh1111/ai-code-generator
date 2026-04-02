// frontend/src/components/Header.jsx
import React from 'react';

const Header = ({ historyCount, onToggleHistory }) => {
  return (
    <header className="relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 
                            rounded-2xl flex items-center justify-center shadow-lg 
                            shadow-primary-500/30 animate-float">
              <span className="text-2xl">⚡</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold gradient-text">
                AI Code Generator
              </h1>
              <p className="text-sm text-gray-400 mt-0.5">
                Describe what you need — get production-ready code instantly
              </p>
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleHistory}
              className="btn-secondary flex items-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              History
              {historyCount > 0 && (
                <span className="bg-primary-500 text-white text-xs rounded-full 
                                 w-5 h-5 flex items-center justify-center">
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