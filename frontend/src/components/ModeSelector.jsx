// frontend/src/components/ModeSelector.jsx
import React from 'react';
import { MODES } from '../utils/api';

const ModeSelector = ({ selectedMode, onSelectMode, disabled }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-400 mb-3">
        What do you want to do?
      </label>
      <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
        {MODES.map((mode) => {
          const isSelected = selectedMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => !disabled && onSelectMode(mode.id)}
              disabled={disabled}
              className={`
                relative flex flex-col items-center gap-1.5 p-3 rounded-xl
                border transition-all duration-300 text-center
                ${isSelected
                  ? `${mode.bgColor} ${mode.borderColor} shadow-lg`
                  : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <span className="text-xl">{mode.icon}</span>
              <span className={`text-xs font-semibold ${isSelected ? mode.textColor : 'text-gray-300'}`}>
                {mode.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ModeSelector;