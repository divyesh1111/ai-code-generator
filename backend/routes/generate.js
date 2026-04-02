// backend/routes/generate.js
const express = require('express');
const OpenAI = require('openai');
const dotenv = require('dotenv');

dotenv.config();
const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: process.env.NVIDIA_BASE_URL,
});

// Build the system prompt for code generation
function buildSystemPrompt(language) {
  return `You are an expert code generator. 
You ONLY output code — no explanations, no markdown fences, no comments outside the code unless they are inline code comments.
Generate clean, production-ready, well-structured ${language} code.
If the user asks for a full file, include proper imports/headers.
Do NOT wrap your response in \`\`\` markdown code blocks.
Just output raw code.`;
}

// POST /api/generate
router.post('/', async (req, res) => {
  try {
    const { prompt, language } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const lang = language || 'JavaScript';
    const systemPrompt = buildSystemPrompt(lang);

    const userMessage = `Generate ${lang} code for the following requirement:\n\n${prompt}`;

    console.log(`📝 Generating ${lang} code for: "${prompt.substring(0, 80)}..."`);

    // Non-streaming response for simplicity
    const completion = await openai.chat.completions.create({
      model: process.env.AI_MODEL || 'google/gemma-7b',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.2,
      top_p: 0.7,
      max_tokens: 2048,
      stream: false,
    });

    const generatedCode = completion.choices[0]?.message?.content || '';

    // Clean up the response — remove markdown code fences if present
    const cleanedCode = generatedCode
      .replace(/^```[\w]*\n?/gm, '')
      .replace(/```$/gm, '')
      .trim();

    console.log(`✅ Code generated successfully (${cleanedCode.length} chars)`);

    res.json({
      success: true,
      code: cleanedCode,
      language: lang,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('❌ Generation error:', error.message);
    res.status(500).json({
      error: 'Failed to generate code',
      message: error.message,
    });
  }
});

// POST /api/generate/stream  (Streaming endpoint)
router.post('/stream', async (req, res) => {
  try {
    const { prompt, language } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const lang = language || 'JavaScript';
    const systemPrompt = buildSystemPrompt(lang);
    const userMessage = `Generate ${lang} code for the following requirement:\n\n${prompt}`;

    // Set headers for SSE (Server-Sent Events)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const completion = await openai.chat.completions.create({
      model: process.env.AI_MODEL || 'google/gemma-7b',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.2,
      top_p: 0.7,
      max_tokens: 2048,
      stream: true,
    });

    for await (const chunk of completion) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();

  } catch (error) {
    console.error('❌ Stream error:', error.message);
    res.status(500).json({ error: 'Streaming failed', message: error.message });
  }
});

module.exports = router;