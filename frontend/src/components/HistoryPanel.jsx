// frontend/src/components/HistoryPanel.jsx
import React from 'react';
import { getModeById } from '../utils/api';

const HistoryPanel = ({ history, onSelect, onClose, onClear }) => {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative w-full max-w-md bg-dark-200 border-l border-white/10 
                      shadow-2xl overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-dark-200/95 backdrop-blur-md 
                        border-b border-white/10 p-5 flex items-center justify-between z-10">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            History
          </h2>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button onClick={onClear}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors">
                Clear All
              </button>
            )}
            <button onClick={onClose}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="p-4 space-y-2">
          {history.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">📭</div>
              <p className="text-gray-400 text-sm">No history yet</p>
              <p className="text-gray-600 text-xs mt-1">Your results will appear here</p>
            </div>
          ) : (
            history.map((item, index) => {
              const itemMode = getModeById(item.mode);
              return (
                <button
                  key={index}
                  onClick={() => onSelect(item)}
                  className="w-full text-left glass-card p-3.5 hover:bg-white/10 
                             transition-all duration-200 group"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-lg mt-0.5">{itemMode.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium truncate 
                                    group-hover:text-primary-300 transition-colors">
                        {item.prompt || item.mode + ' request'}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={`text-[10px] ${itemMode.bgColor} ${itemMode.textColor} 
                                         px-2 py-0.5 rounded-md font-medium`}>
                          {itemMode.label}
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {item.language}
                        </span>
                        <span className="text-[10px] text-gray-600">
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                    <svg className="w-4 h-4 text-gray-600 group-hover:text-primary-400 
                                    transition-colors flex-shrink-0 mt-1"
                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPanel;