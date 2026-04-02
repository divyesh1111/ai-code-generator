// frontend/src/components/ChatMessage.jsx
import React, { useState } from 'react';

const ChatMessage = ({ content, mode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Format content with sections and styling
  const formatContent = (text) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      // Headers with emoji
      if (/^[📋🔍⚙️💡🔴🟡🟢📝⭐❌✅⚠️🧪📖🚀]/.test(line.trim())) {
        return (
          <div key={index} className="mt-4 mb-2 text-base font-bold text-white">
            {line}
          </div>
        );
      }

      // Section headers (ALL CAPS with colon)
      if (/^[A-Z][A-Z\s]{3,}:/.test(line.trim())) {
        return (
          <div key={index} className="mt-4 mb-2 text-sm font-bold text-primary-400 uppercase tracking-wide">
            {line}
          </div>
        );
      }

      // Numbered items (1. or 1))
      if (/^\d+[.)]/.test(line.trim())) {
        return (
          <div key={index} className="ml-2 mb-1 text-[14px] text-gray-300 leading-relaxed">
            {line}
          </div>
        );
      }

      // Bullet points
      if (/^[-•*]/.test(line.trim())) {
        return (
          <div key={index} className="ml-4 mb-1 text-[14px] text-gray-300 leading-relaxed flex gap-2">
            <span className="text-primary-500 mt-0.5">•</span>
            <span>{line.replace(/^[-•*]\s*/, '')}</span>
          </div>
        );
      }

      // Empty lines
      if (line.trim() === '') {
        return <div key={index} className="h-2" />;
      }

      // Inline code detection - using backticks
      const formattedLine = line.split('`').map((part, i) => {
        // Odd indices are inside backticks (code)
        if (i % 2 === 1) {
          return (
            <code 
              key={i} 
              className="bg-white/10 text-primary-300 px-1.5 py-0.5 rounded text-[13px] font-mono"
            >
              {part}
            </code>
          );
        }
        return part;
      });

      return (
        <div key={index} className="text-[14px] text-gray-300 leading-relaxed mb-0.5">
          {formattedLine}
        </div>
      );
    });
  };

  return (
    <div className="glass-card overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          AI Response
        </div>
        <button
          onClick={handleCopy}
          className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-green-400">Copied!</span>
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-5 lg:p-6 max-h-[600px] overflow-y-auto">
        {formatContent(content)}
      </div>

      {/* Bottom bar */}
      <div className="px-5 py-2.5 bg-white/5 border-t border-white/10">
        <span className="text-xs text-gray-500">
          {content.length} characters • {mode} mode
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;