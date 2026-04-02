// frontend/src/utils/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generate code (non-streaming)
export const generateCode = async (prompt, language) => {
  try {
    const response = await apiClient.post('/generate', {
      prompt,
      language,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || 'Server error occurred');
    } else if (error.request) {
      throw new Error('Cannot connect to server. Make sure the backend is running.');
    } else {
      throw new Error(error.message);
    }
  }
};

// Generate code (streaming via SSE)
export const generateCodeStream = async (prompt, language, onChunk, onDone) => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, language }),
    });

    if (!response.ok) {
      throw new Error('Stream request failed');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop(); // keep incomplete line in buffer

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') {
            onDone && onDone();
            return;
          }
          try {
            const parsed = JSON.parse(data);
            onChunk && onChunk(parsed.content);
          } catch (e) {
            // skip malformed chunks
          }
        }
      }
    }

    onDone && onDone();
  } catch (error) {
    throw new Error(error.message || 'Streaming failed');
  }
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