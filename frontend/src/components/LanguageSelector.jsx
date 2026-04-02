// frontend/src/components/LanguageSelector.jsx
import React, { useState, useRef, useEffect } from 'react';
import { LANGUAGES } from '../utils/api';

const LanguageSelector = ({ selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedLang = LANGUAGES.find((l) => l.value === selected) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-400 mb-2">
        Programming Language
      </label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between input-field cursor-pointer 
                   hover:border-primary-500/30"
      >
        <span className="flex items-center gap-2">
          <span className="text-lg">{selectedLang.icon}</span>
          <span>{selectedLang.label}</span>
        </span>
        <svg
          className={`w-5 h-5 text-gray-400 transition-transform duration-200 
                      ${isOpen ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full glass-card shadow-2xl 
                        shadow-black/50 max-h-64 overflow-y-auto">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.value}
              onClick={() => {
                onSelect(lang.value);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left 
                          transition-colors duration-150 hover:bg-white/10
                          ${lang.value === selected
                            ? 'bg-primary-600/20 text-primary-300'
                            : 'text-gray-300'
                          }`}
            >
              <span className="text-lg">{lang.icon}</span>
              <span className="text-sm font-medium">{lang.label}</span>
              {lang.value === selected && (
                <svg className="w-4 h-4 ml-auto text-primary-400" fill="currentColor"
                     viewBox="0 0 20 20">
                  <path fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;