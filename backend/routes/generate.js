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

// Build prompt based on mode
function buildPrompt(mode, prompt, language, code, targetLanguage) {
  const prompts = {

    generate: `You are an expert code generator.
You ONLY output code — no explanations, no markdown fences.
Generate clean, production-ready, well-structured ${language} code.
Include proper imports/headers if needed.
Do NOT wrap your response in \`\`\` markdown code blocks.
Just output raw code.

Generate ${language} code for the following requirement:

${prompt}`,

    fix: `You are an expert code debugger and fixer.
The user has provided code that has errors or bugs.
Your job is to:
1. Identify ALL errors and bugs in the code
2. Fix every issue
3. Return the COMPLETE fixed code
4. Add a comment at the top starting with "// FIXES APPLIED:" listing what you fixed

Do NOT wrap your response in \`\`\` markdown code blocks.
Output the complete fixed code.

${prompt ? `Error message or description: ${prompt}\n\n` : ''}Here is the broken ${language} code to fix:

${code}`,

    explain: `You are an expert code explainer and teacher.
Explain the following code in a clear, detailed, beginner-friendly way.
Structure your explanation as:

📋 OVERVIEW: What this code does (1-2 sentences)

🔍 LINE-BY-LINE BREAKDOWN:
Go through the important parts and explain what each section does.

⚙️ KEY CONCEPTS:
List and briefly explain any important programming concepts used.

💡 TIPS:
Any best practices or improvements you'd suggest.

Here is the ${language} code to explain:

${code}`,

    optimize: `You are an expert code optimizer and performance engineer.
Your job is to optimize the following code for:
- Performance and speed
- Memory efficiency  
- Code readability and best practices
- Remove redundant code
- Use modern language features

Add a comment at the top starting with "// OPTIMIZATIONS:" listing what you improved.

Do NOT wrap your response in \`\`\` markdown code blocks.
Output the complete optimized code.

Here is the ${language} code to optimize:

${code}`,

    convert: `You are an expert code converter and translator.
Convert the following code from ${language} to ${targetLanguage}.
Make sure the converted code:
- Is idiomatic to ${targetLanguage} (uses proper conventions)
- Maintains the same functionality
- Uses proper imports/headers for ${targetLanguage}
- Follows ${targetLanguage} best practices

Add a comment at the top noting it was converted from ${language}.

Do NOT wrap your response in \`\`\` markdown code blocks.
Output the complete converted code.

Here is the ${language} code to convert to ${targetLanguage}:

${code}`,

    ask: `You are a senior software engineer and programming expert.
Answer the following programming question clearly and thoroughly.
If the question involves code, include code examples.
If showing code, do NOT use markdown code fences.
Structure your answer with clear sections.
Be practical and give real-world advice.

Question: ${prompt}`,

    review: `You are a senior code reviewer performing a thorough code review.
Review the following ${language} code and provide:

🔴 CRITICAL ISSUES: Security vulnerabilities, bugs, crashes
🟡 WARNINGS: Performance issues, bad practices, potential problems  
🟢 GOOD PRACTICES: Things done well
📝 SUGGESTIONS: Improvements and recommendations
⭐ RATING: Rate the code quality from 1-10

Be specific — reference line numbers or code sections.

Here is the ${language} code to review:

${code}`,

    document: `You are an expert technical writer and code documenter.
Add comprehensive documentation to the following ${language} code:
- Add file-level documentation at the top
- Add function/method documentation with parameters, return types, and descriptions
- Add inline comments for complex logic
- If applicable, add usage examples in comments

Do NOT wrap your response in \`\`\` markdown code blocks.
Output the fully documented code.

Here is the ${language} code to document:

${code}`,

    test: `You are an expert in software testing and quality assurance.
Generate comprehensive test cases for the following ${language} code.
Include:
- Unit tests for each function/method
- Edge cases
- Error handling tests
- Use the standard testing framework for ${language}

Do NOT wrap your response in \`\`\` markdown code blocks.
Output the complete test code.

Here is the ${language} code to generate tests for:

${code}`,

  };

  return prompts[mode] || prompts.ask;
}

// Determine if the response is primarily code or text
function isCodeResponse(mode) {
  return ['generate', 'fix', 'optimize', 'convert', 'document', 'test'].includes(mode);
}

// POST /api/generate
router.post('/', async (req, res) => {
  try {
    const { prompt, language, code, mode, targetLanguage } = req.body;

    // Validation based on mode
    const needsCode = ['fix', 'explain', 'optimize', 'convert', 'review', 'document', 'test'];
    const needsPrompt = ['generate', 'ask'];

    if (needsPrompt.includes(mode) && (!prompt || !prompt.trim())) {
      return res.status(400).json({ error: 'Please enter a description or question' });
    }

    if (needsCode.includes(mode) && (!code || !code.trim())) {
      return res.status(400).json({ error: 'Please paste your code' });
    }

    if (mode === 'convert' && !targetLanguage) {
      return res.status(400).json({ error: 'Please select a target language' });
    }

    const lang = language || 'JavaScript';
    const fullPrompt = buildPrompt(mode, prompt, lang, code, targetLanguage);

    console.log(`📝 Mode: ${mode} | Language: ${lang} | Prompt: "${(prompt || '').substring(0, 60)}..."`);

    const completion = await openai.chat.completions.create({
      model: process.env.AI_MODEL || 'google/gemma-7b',
      messages: [
        { role: 'user', content: fullPrompt }
      ],
      temperature: mode === 'generate' ? 0.2 : 0.3,
      top_p: 0.7,
      max_tokens: 4096,
      stream: false,
    });

    const generatedContent = completion.choices[0]?.message?.content || '';

    // Clean up markdown fences if present
    const cleanedContent = generatedContent
      .replace(/^```[\w]*\n?/gm, '')
      .replace(/```\s*$/gm, '')
      .trim();

    console.log(`✅ Response generated (${cleanedContent.length} chars)`);

    res.json({
      success: true,
      content: cleanedContent,
      mode,
      isCode: isCodeResponse(mode),
      language: mode === 'convert' ? targetLanguage : lang,
      sourceLanguage: lang,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('❌ Error:', error.message);
    res.status(500).json({
      error: 'Failed to process request',
      message: error.message,
    });
  }
});

// POST /api/generate/stream
router.post('/stream', async (req, res) => {
  try {
    const { prompt, language, code, mode, targetLanguage } = req.body;

    const lang = language || 'JavaScript';
    const fullPrompt = buildPrompt(mode || 'generate', prompt, lang, code, targetLanguage);

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const completion = await openai.chat.completions.create({
      model: process.env.AI_MODEL || 'google/gemma-7b',
      messages: [
        { role: 'user', content: fullPrompt }
      ],
      temperature: 0.3,
      top_p: 0.7,
      max_tokens: 4096,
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