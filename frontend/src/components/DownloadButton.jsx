// frontend/src/components/DownloadButton.jsx
import React from 'react';
import { getFileExtension } from '../utils/api';

const DownloadButton = ({ code, language, className = '' }) => {
  const handleDownload = () => {
    if (!code) return;

    const ext = getFileExtension(language);
    const fileName = `generated-code${ext}`;
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={!code}
      className={`flex items-center gap-2 text-sm ${className}`}
      title={`Download as ${getFileExtension(language)}`}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 
                 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Download {getFileExtension(language)}
    </button>
  );
};

export default DownloadButton;