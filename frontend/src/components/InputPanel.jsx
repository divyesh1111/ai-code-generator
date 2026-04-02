// frontend/src/components/InputPanel.jsx
import React, { useState } from 'react';
import ModeSelector from './ModeSelector';
import LanguageSelector from './LanguageSelector';
import { getModeById, LANGUAGES } from '../utils/api';

const EXAMPLE_PROMPTS = {
  generate: [
    'Create a responsive navbar with dropdown menus',
    'Build a REST API for user authentication',
    'Generate a to-do list app with local storage',
    'Create a modal component with animations',
  ],
  fix: [
    'TypeError: Cannot read property of undefined',
    'Infinite loop in useEffect',
    'CORS error when fetching API',
    'State not updating in React',
  ],
  ask: [
    'What is the difference between let, const, and var?',
    'How does async/await work in JavaScript?',
    'Explain REST API best practices',
    'How to prevent SQL injection?',
  ],
};

const InputPanel = ({
  mode,
  onModeChange,
  language,
  onLanguageChange,
  onSubmit,
  isLoading,
}) => {
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('Python');

  const currentMode = getModeById(mode);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return;

    onSubmit({
      mode,
      prompt: prompt.trim(),
      code: code.trim(),
      language,
      targetLanguage,
    });
  };

  const handleExampleClick = (example) => {
    if (currentMode.needsPrompt) {
      setPrompt(example);
    }
  };

  const isValid = () => {
    if (currentMode.needsPrompt && !prompt.trim()) return false;
    if (currentMode.needsCode && !code.trim()) return false;
    if (currentMode.needsTarget && !targetLanguage) return false;
    if (currentMode.promptOptional && !code.trim()) return false;
    return true;
  };

  // Get placeholder text based on mode
  const getPromptPlaceholder = () => {
    switch (mode) {
      case 'generate':
        return 'Describe the code you want to generate...\ne.g., Create a responsive login page with form validation';
      case 'fix':
        return '(Optional) Paste the error message or describe the issue...';
      case 'ask':
        return 'Ask any programming question...\ne.g., How does event delegation work in JavaScript?';
      default:
        return 'Enter your description...';
    }
  };

  const getCodePlaceholder = () => {
    switch (mode) {
      case 'fix':
        return 'Paste your broken code here...';
      case 'explain':
        return 'Paste the code you want explained...';
      case 'optimize':
        return 'Paste the code you want optimized...';
      case 'convert':
        return `Paste the ${language} code to convert...`;
      case 'review':
        return 'Paste the code you want reviewed...';
      case 'document':
        return 'Paste the code you want documented...';
      case 'test':
        return 'Paste the code you want tests generated for...';
      default:
        return 'Paste your code here...';
    }
  };

  const getSubmitText = () => {
    switch (mode) {
      case 'generate': return 'Generate Code';
      case 'fix': return 'Fix Code';
      case 'explain': return 'Explain Code';
      case 'optimize': return 'Optimize Code';
      case 'convert': return 'Convert Code';
      case 'review': return 'Review Code';
      case 'document': return 'Add Documentation';
      case 'test': return 'Generate Tests';
      case 'ask': return 'Get Answer';
      default: return 'Submit';
    }
  };

  const examples = EXAMPLE_PROMPTS[mode] || [];

  return (
    <div className="glass-card p-5 lg:p-7 space-y-5">
      {/* Mode Selector */}
      <ModeSelector
        selectedMode={mode}
        onSelectMode={onModeChange}
        disabled={isLoading}
      />

      {/* Divider */}
      <div className="border-t border-white/10" />

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Source Language Selector */}
        <LanguageSelector
          selected={language}
          onSelect={onLanguageChange}
          label={mode === 'convert' ? 'Source Language' : 'Programming Language'}
        />

        {/* Target Language (Convert mode only) */}
        {currentMode.needsTarget && (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Convert To
            </label>
            <div className="relative">
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="input-field appearance-none cursor-pointer pr-10"
                disabled={isLoading}
              >
                {LANGUAGES.filter((l) => l.value !== language).map((lang) => (
                  <option key={lang.value} value={lang.value}
                          className="bg-dark-200 text-white">
                    {lang.icon} {lang.label}
                  </option>
                ))}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        )}

        {/* Prompt Input (for generate, ask, fix-optional) */}
        {(currentMode.needsPrompt || currentMode.promptOptional) && (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              {mode === 'fix'
                ? 'Error Message / Description (optional)'
                : mode === 'ask'
                  ? 'Your Question'
                  : 'What do you want to build?'
              }
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={getPromptPlaceholder()}
              rows={mode === 'ask' ? 4 : 3}
              className="input-field resize-none text-[14px] leading-relaxed"
              disabled={isLoading}
            />
          </div>
        )}

        {/* Code Input (for fix, explain, optimize, convert, review, document, test) */}
        {currentMode.needsCode && (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Your Code
            </label>
            <div className="relative">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={getCodePlaceholder()}
                rows={10}
                className="input-field resize-none font-mono text-[13px] 
                           leading-relaxed bg-dark-300/50"
                disabled={isLoading}
                spellCheck="false"
              />
              {/* Line count */}
              <div className="absolute bottom-3 right-3 text-xs text-gray-600">
                {code.split('\n').length} lines
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isValid() || isLoading}
          className={`w-full flex items-center justify-center gap-3 py-3.5 px-6 
                      rounded-xl font-semibold text-white text-[15px]
                      transition-all duration-300 transform hover:scale-[1.02]
                      shadow-lg disabled:opacity-50 disabled:cursor-not-allowed 
                      disabled:hover:scale-100
                      bg-gradient-to-r ${currentMode.color}
                      hover:shadow-xl`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10"
                        stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing...
            </>
          ) : (
            <>
              <span className="text-lg">{currentMode.icon}</span>
              {getSubmitText()}
            </>
          )}
        </button>
      </form>

      {/* Examples */}
      {examples.length > 0 && (
        <div className="pt-4 border-t border-white/10">
          <p className="text-xs font-medium text-gray-500 mb-2">💡 Try an example:</p>
          <div className="flex flex-wrap gap-1.5">
            {examples.map((ex, i) => (
              <button
                key={i}
                onClick={() => handleExampleClick(ex)}
                disabled={isLoading}
                className="text-[11px] bg-white/5 hover:bg-white/10 text-gray-400 
                           hover:text-gray-300 border border-white/5 hover:border-white/15
                           rounded-lg px-2.5 py-1 transition-all duration-200"
              >
                {ex.length > 40 ? ex.substring(0, 40) + '...' : ex}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InputPanel;