// frontend/src/components/CodeOutput.jsx
import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import DownloadButton from './DownloadButton';
import { getModeById } from '../utils/api';

const LANG_MAP = {
  'JavaScript': 'javascript',
  'Python': 'python',
  'HTML': 'html',
  'CSS': 'css',
  'React JSX': 'jsx',
  'TypeScript': 'typescript',
  'Java': 'java',
  'C++': 'cpp',
  'C#': 'csharp',
  'PHP': 'php',
  'Ruby': 'ruby',
  'Go': 'go',
  'Rust': 'rust',
  'SQL': 'sql',
  'Swift': 'swift',
  'Kotlin': 'kotlin',
};

const CodeOutput = ({ code, language, isEditing, onToggleEdit, onCodeChange, mode }) => {
  const [copied, setCopied] = useState(false);
  const currentMode = getModeById(mode);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const syntaxLang = LANG_MAP[language] || 'javascript';

  return (
    <div className="glass-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 
                      bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-0.5 rounded-md ${currentMode.bgColor} ${currentMode.textColor} font-medium`}>
              {currentMode.icon} {currentMode.label}
            </span>
            <span className="text-xs text-gray-500 font-mono">
              {language}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Copy */}
          <button onClick={handleCopy}
                  className="btn-secondary text-[11px] flex items-center gap-1 py-1 px-2.5">
            {copied ? (
              <span className="text-green-400 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied
              </span>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>

          {/* Edit Toggle */}
          <button onClick={onToggleEdit}
                  className={`btn-secondary text-[11px] flex items-center gap-1 py-1 px-2.5
                              ${isEditing ? 'bg-primary-600/20 border-primary-500/30 text-primary-300' : ''}`}>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            {isEditing ? 'Preview' : 'Edit'}
          </button>

          {/* Download */}
          <DownloadButton code={code} language={language}
                          className="btn-secondary text-[11px] py-1 px-2.5" />
        </div>
      </div>

      {/* Code Area */}
      <div className="relative">
        {isEditing ? (
          <textarea
            value={code}
            onChange={(e) => onCodeChange(e.target.value)}
            className="w-full min-h-[400px] bg-[#1e1e1e] text-gray-300 p-5 
                       font-mono text-sm leading-relaxed resize-y
                       focus:outline-none border-none"
            spellCheck="false"
          />
        ) : (
          <SyntaxHighlighter
            language={syntaxLang}
            style={vscDarkPlus}
            showLineNumbers
            wrapLines
            customStyle={{
              margin: 0,
              padding: '1.25rem',
              background: '#1e1e1e',
              fontSize: '0.8rem',
              lineHeight: '1.7',
              minHeight: '400px',
              borderRadius: 0,
            }}
            lineNumberStyle={{
              minWidth: '2.5em',
              paddingRight: '1em',
              color: '#555',
              userSelect: 'none',
            }}
          >
            {code}
          </SyntaxHighlighter>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between px-4 py-2 
                      bg-white/5 border-t border-white/10">
        <span className="text-[11px] text-gray-500">
          {code.split('\n').length} lines • {code.length} chars
        </span>
        <span className="text-[11px] text-gray-500 font-mono">
          {language}
        </span>
      </div>
    </div>
  );
};

export default CodeOutput;