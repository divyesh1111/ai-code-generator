// frontend/src/utils/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Main request function
export const sendRequest = async ({ mode, prompt, language, code, targetLanguage }) => {
  try {
    const response = await apiClient.post('/generate', {
      mode,
      prompt,
      language,
      code,
      targetLanguage,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || error.response.data.error || 'Server error');
    } else if (error.request) {
      throw new Error('Cannot connect to server. Make sure the backend is running on port 5000.');
    } else {
      throw new Error(error.message);
    }
  }
};

// Backward compatible
export const generateCode = async (prompt, language) => {
  return sendRequest({ mode: 'generate', prompt, language });
};

// Health check
export const checkHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch {
    throw new Error('Backend is not reachable');
  }
};

// Mode definitions
export const MODES = [
  {
    id: 'generate',
    label: 'Generate',
    icon: '⚡',
    description: 'Generate code from description',
    needsCode: false,
    needsPrompt: true,
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    textColor: 'text-blue-400',
  },
  {
    id: 'fix',
    label: 'Fix & Debug',
    icon: '🔧',
    description: 'Fix errors in your code',
    needsCode: true,
    needsPrompt: false,
    promptOptional: true,
    color: 'from-red-500 to-orange-600',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    textColor: 'text-red-400',
  },
  {
    id: 'explain',
    label: 'Explain',
    icon: '📖',
    description: 'Understand what code does',
    needsCode: true,
    needsPrompt: false,
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    textColor: 'text-green-400',
  },
  {
    id: 'optimize',
    label: 'Optimize',
    icon: '🚀',
    description: 'Improve performance & quality',
    needsCode: true,
    needsPrompt: false,
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    textColor: 'text-purple-400',
  },
  {
    id: 'convert',
    label: 'Convert',
    icon: '🔄',
    description: 'Translate to another language',
    needsCode: true,
    needsPrompt: false,
    needsTarget: true,
    color: 'from-cyan-500 to-teal-600',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
    textColor: 'text-cyan-400',
  },
  {
    id: 'review',
    label: 'Review',
    icon: '🔍',
    description: 'Get a code review',
    needsCode: true,
    needsPrompt: false,
    color: 'from-yellow-500 to-amber-600',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    textColor: 'text-yellow-400',
  },
  {
    id: 'document',
    label: 'Document',
    icon: '📝',
    description: 'Add documentation & comments',
    needsCode: true,
    needsPrompt: false,
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
    textColor: 'text-pink-400',
  },
  {
    id: 'test',
    label: 'Test',
    icon: '🧪',
    description: 'Generate test cases',
    needsCode: true,
    needsPrompt: false,
    color: 'from-teal-500 to-green-600',
    bgColor: 'bg-teal-500/10',
    borderColor: 'border-teal-500/30',
    textColor: 'text-teal-400',
  },
  {
    id: 'ask',
    label: 'Ask AI',
    icon: '💬',
    description: 'Ask any programming question',
    needsCode: false,
    needsPrompt: true,
    color: 'from-indigo-500 to-purple-600',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/30',
    textColor: 'text-indigo-400',
  },
];

// Language options
export const LANGUAGES = [
  { value: 'JavaScript', label: 'JavaScript', ext: '.js', icon: '🟨' },
  { value: 'Python', label: 'Python', ext: '.py', icon: '🐍' },
  { value: 'HTML', label: 'HTML', ext: '.html', icon: '🌐' },
  { value: 'CSS', label: 'CSS', ext: '.css', icon: '🎨' },
  { value: 'React JSX', label: 'React (JSX)', ext: '.jsx', icon: '⚛️' },
  { value: 'TypeScript', label: 'TypeScript', ext: '.ts', icon: '🔷' },
  { value: 'Java', label: 'Java', ext: '.java', icon: '☕' },
  { value: 'C++', label: 'C++', ext: '.cpp', icon: '⚙️' },
  { value: 'C#', label: 'C#', ext: '.cs', icon: '🟪' },
  { value: 'PHP', label: 'PHP', ext: '.php', icon: '🐘' },
  { value: 'Ruby', label: 'Ruby', ext: '.rb', icon: '💎' },
  { value: 'Go', label: 'Go', ext: '.go', icon: '🐹' },
  { value: 'Rust', label: 'Rust', ext: '.rs', icon: '🦀' },
  { value: 'SQL', label: 'SQL', ext: '.sql', icon: '🗃️' },
  { value: 'Swift', label: 'Swift', ext: '.swift', icon: '🍎' },
  { value: 'Kotlin', label: 'Kotlin', ext: '.kt', icon: '🟣' },
];

export const getFileExtension = (language) => {
  const lang = LANGUAGES.find((l) => l.value === language);
  return lang ? lang.ext : '.txt';
};

export const getModeById = (id) => {
  return MODES.find((m) => m.id === id) || MODES[0];
};