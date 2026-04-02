// frontend/src/components/CodeInput.jsx
import React, { useState } from 'react';
import LanguageSelector from './LanguageSelector';

const EXAMPLE_PROMPTS = [
  'Create a responsive navbar with a logo and hamburger menu',
  'Build a REST API endpoint for user registration with validation',
  'Generate a contact form with email validation',
  'Create a to-do list with add, delete, and toggle features',
  'Build a countdown timer component',
  'Generate a card grid layout with hover effects',
];

const CodeInput = ({ onGenerate, isLoading, language, onLanguageChange }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt.trim());
    }
  };

  const handleExampleClick = (example) => {
    setPrompt(example);
  };

  return (
    <div className="glass-card p-6 lg:p-8">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor"
             viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Describe Your Code
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Language Selector */}
        <LanguageSelector selected={language} onSelect={onLanguageChange} />

        {/* Prompt Input */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            What do you want to build?
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Create a responsive login page with email and password fields, 
a remember me checkbox, and a submit button with form validation..."
            rows={5}
            className="input-field resize-none font-normal text-[15px] leading-relaxed"
            disabled={isLoading}
          />
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-gray-500">
              Be as specific as possible for better results
            </span>
            <span className={`text-xs ${prompt.length > 500 
              ? 'text-yellow-400' : 'text-gray-500'}`}>
              {prompt.length}/1000
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!prompt.trim() || isLoading}
          className="btn-primary w-full flex items-center justify-center gap-3 text-base"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10"
                        stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating Code...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Generate Code
            </>
          )}
        </button>
      </form>

      {/* Example Prompts */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <p className="text-sm font-medium text-gray-400 mb-3">💡 Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              disabled={isLoading}
              className="text-xs bg-white/5 hover:bg-primary-600/20 
                         text-gray-400 hover:text-primary-300 
                         border border-white/10 hover:border-primary-500/30
                         rounded-lg px-3 py-1.5 transition-all duration-200"
            >
              {example.length > 45 ? example.substring(0, 45) + '...' : example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CodeInput;