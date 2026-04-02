// frontend/src/components/OutputPanel.jsx
import React from 'react';
import CodeOutput from './CodeOutput';
import ChatMessage from './ChatMessage';
import LoadingSpinner from './LoadingSpinner';
import { getModeById } from '../utils/api';

const OutputPanel = ({
  result,
  mode,
  isLoading,
  hasResult,
  isEditing,
  onToggleEdit,
  onCodeChange,
}) => {
  const currentMode = getModeById(mode);

  // Loading state
  if (isLoading) {
    return <LoadingSpinner mode={mode} />;
  }

  // Result exists
  if (hasResult && result) {
    // If it's a code response, show code output
    if (result.isCode) {
      return (
        <CodeOutput
          code={result.content}
          language={result.language}
          isEditing={isEditing}
          onToggleEdit={onToggleEdit}
          onCodeChange={onCodeChange}
          mode={mode}
        />
      );
    }

    // If it's a text response (explain, review, ask), show chat message
    return <ChatMessage content={result.content} mode={mode} />;
  }

  // Empty / Welcome state
  return (
    <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[450px] text-center">
      <div className="text-6xl mb-5 animate-float">
        {currentMode.icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">
        {getWelcomeTitle(mode)}
      </h3>
      <p className="text-gray-400 max-w-md text-sm leading-relaxed mb-6">
        {getWelcomeDescription(mode)}
      </p>

      {/* Feature pills */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-gray-500">
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>⚡</span> Generate
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>🔧</span> Fix & Debug
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>📖</span> Explain
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>🚀</span> Optimize
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>🔄</span> Convert
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>🔍</span> Review
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>📝</span> Document
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>🧪</span> Test
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
          <span>💬</span> Ask AI
        </div>
      </div>
    </div>
  );
};

function getWelcomeTitle(mode) {
  const titles = {
    generate: 'Ready to Generate Code',
    fix: 'Paste Your Broken Code',
    explain: 'Get Code Explained',
    optimize: 'Optimize Your Code',
    convert: 'Convert Between Languages',
    review: 'Get a Code Review',
    document: 'Auto-Document Your Code',
    test: 'Generate Test Cases',
    ask: 'Ask Any Programming Question',
  };
  return titles[mode] || 'AI Coding Assistant';
}

function getWelcomeDescription(mode) {
  const descriptions = {
    generate: 'Describe what you want to build in natural language and get clean, production-ready code instantly.',
    fix: 'Paste your code with errors, optionally include the error message, and get a fully fixed version.',
    explain: 'Paste any code and get a detailed, beginner-friendly explanation of how it works.',
    optimize: 'Paste your code and get an optimized version with performance improvements and best practices.',
    convert: 'Paste code in one language and convert it to another while maintaining functionality.',
    review: 'Get a professional code review with issues, warnings, and improvement suggestions.',
    document: 'Automatically add comprehensive documentation and comments to your code.',
    test: 'Generate comprehensive test cases and unit tests for your code.',
    ask: 'Ask anything about programming, algorithms, best practices, or debugging strategies.',
  };
  return descriptions[mode] || 'Your AI-powered coding assistant for everything.';
}

export default OutputPanel;