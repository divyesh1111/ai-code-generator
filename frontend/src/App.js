// frontend/src/App.js
import React, { useState, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import HistoryPanel from './components/HistoryPanel';
import { sendRequest, getModeById } from './utils/api';

function App() {
  const [mode, setMode] = useState('generate');
  const [language, setLanguage] = useState('JavaScript');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [hasResult, setHasResult] = useState(false);

  const handleSubmit = useCallback(async (data) => {
    setIsLoading(true);
    setIsEditing(false);
    setHasResult(true);

    const currentMode = getModeById(data.mode);

    const successToast = {
      style: {
        background: '#1e293b',
        color: '#fff',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        fontSize: '14px',
      },
      iconTheme: { primary: '#6366f1', secondary: '#fff' },
    };

    const errorToast = {
      style: {
        background: '#1e293b',
        color: '#fff',
        border: '1px solid rgba(239, 68, 68, 0.3)',
        fontSize: '14px',
      },
    };

    try {
      const response = await sendRequest(data);

      if (response.success && response.content) {
        setResult(response);

        const historyItem = {
          mode: data.mode,
          prompt: data.prompt || `${currentMode.label} — ${data.language}`,
          language: data.language,
          result: response,
          timestamp: response.timestamp || new Date().toISOString(),
        };
        setHistory((prev) => [historyItem, ...prev].slice(0, 30));

        toast.success(`${currentMode.icon} ${currentMode.label} completed!`, successToast);
      } else {
        throw new Error('No response received');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.message || 'Something went wrong', errorToast);
      setHasResult(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleHistorySelect = (item) => {
    setResult(item.result);
    setMode(item.mode);
    setLanguage(item.language);
    setHasResult(true);
    setShowHistory(false);
    toast.success('Loaded from history', {
      style: {
        background: '#1e293b',
        color: '#fff',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        fontSize: '14px',
      },
      iconTheme: { primary: '#6366f1', secondary: '#fff' },
    });
  };

  const handleCodeChange = (newCode) => {
    if (result) {
      setResult({ ...result, content: newCode });
    }
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setResult(null);
    setHasResult(false);
    setIsEditing(false);
  };

  const handleClearHistory = () => {
    setHistory([]);
    toast.success('History cleared', {
      style: {
        background: '#1e293b',
        color: '#fff',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        fontSize: '14px',
      },
      iconTheme: { primary: '#6366f1', secondary: '#fff' },
    });
  };

  return (
    <div className="min-h-screen animated-bg">
      <Toaster position="top-right" />

      {/* Background blurs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 
                        bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 
                        bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                        w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <Header
        historyCount={history.length}
        onToggleHistory={() => setShowHistory(true)}
      />

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">

          {/* Left Column — Input Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-4 lg:self-start">
            <InputPanel
              mode={mode}
              onModeChange={handleModeChange}
              language={language}
              onLanguageChange={setLanguage}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>

          {/* Right Column — Output Panel */}
          <div className="lg:col-span-7">
            <OutputPanel
              result={result}
              mode={mode}
              isLoading={isLoading}
              hasResult={hasResult}
              isEditing={isEditing}
              onToggleEdit={() => setIsEditing(!isEditing)}
              onCodeChange={handleCodeChange}
            />
          </div>
        </div>
      </main>

      {/* History Panel */}
      {showHistory && (
        <HistoryPanel
          history={history}
          onSelect={handleHistorySelect}
          onClose={() => setShowHistory(false)}
          onClear={handleClearHistory}
        />
      )}
    </div>
  );
}

export default App;