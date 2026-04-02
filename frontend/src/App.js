// frontend/src/App.js
import React, { useState, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import Header from './components/Header';
import CodeInput from './components/CodeInput';
import CodeOutput from './components/CodeOutput';
import LoadingSpinner from './components/LoadingSpinner';
import HistoryPanel from './components/HistoryPanel';
import { generateCode } from './utils/api';

function App() {
  const [generatedCode, setGeneratedCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = useCallback(async (prompt) => {
    setIsLoading(true);
    setIsEditing(false);
    setHasGenerated(true);

    try {
      const result = await generateCode(prompt, language);

      if (result.success && result.code) {
        setGeneratedCode(result.code);

        // Add to history
        const historyItem = {
          prompt,
          language,
          code: result.code,
          timestamp: result.timestamp || new Date().toISOString(),
        };
        setHistory((prev) => [historyItem, ...prev].slice(0, 20));

        toast.success('Code generated successfully!', {
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid rgba(99, 102, 241, 0.3)',
          },
          iconTheme: { primary: '#6366f1', secondary: '#fff' },
        });
      } else {
        throw new Error('No code was generated');
      }
    } catch (error) {
      console.error('Generation error:', error);
      toast.error(error.message || 'Failed to generate code', {
        style: {
          background: '#1e293b',
          color: '#fff',
          border: '1px solid rgba(239, 68, 68, 0.3)',
        },
      });
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  const handleHistorySelect = (item) => {
    setGeneratedCode(item.code);
    setLanguage(item.language);
    setHasGenerated(true);
    setShowHistory(false);
    toast.success('Loaded from history', {
      style: {
        background: '#1e293b',
        color: '#fff',
        border: '1px solid rgba(99, 102, 241, 0.3)',
      },
    });
  };

  return (
    <div className="min-h-screen animated-bg">
      <Toaster position="top-right" />

      {/* Decorative background blurs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 
                        bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 
                        bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <Header
        historyCount={history.length}
        onToggleHistory={() => setShowHistory(true)}
      />

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Column — Input */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <CodeInput
              onGenerate={handleGenerate}
              isLoading={isLoading}
              language={language}
              onLanguageChange={setLanguage}
            />
          </div>

          {/* Right Column — Output */}
          <div>
            {isLoading ? (
              <LoadingSpinner />
            ) : hasGenerated && generatedCode ? (
              <CodeOutput
                code={generatedCode}
                language={language}
                isEditing={isEditing}
                onToggleEdit={() => setIsEditing(!isEditing)}
                onCodeChange={setGeneratedCode}
              />
            ) : (
              /* Empty / Welcome State */
              <div className="glass-card p-8 flex flex-col items-center 
                              justify-center min-h-[400px] text-center">
                <div className="text-6xl mb-4 animate-float">🚀</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Ready to Generate Code
                </h3>
                <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
                  Describe what you want to build in the input panel, select 
                  your programming language, and let the AI generate clean, 
                  production-ready code for you.
                </p>
                <div className="flex items-center gap-6 mt-8 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    16 Languages
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    AI Powered
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    Instant Download
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* History Panel */}
      {showHistory && (
        <HistoryPanel
          history={history}
          onSelect={handleHistorySelect}
          onClose={() => setShowHistory(false)}
          onClear={() => {
            setHistory([]);
            toast.success('History cleared');
          }}
        />
      )}
    </div>
  );
}

export default App;