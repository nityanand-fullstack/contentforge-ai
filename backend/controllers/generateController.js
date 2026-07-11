const userModel = require('../models/userModel');
const generationModel = require('../models/generationModel');

const TEXT_CREDIT_COST = 1;
const IMAGE_CREDIT_COST = 2;

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const POLLINATIONS_BASE = 'https://image.pollinations.ai/prompt';

function validatePrompt(prompt) {
  if (!prompt || typeof prompt !== 'string') return 'Prompt is required';
  const trimmed = prompt.trim();
  if (trimmed.length < 3) return 'Prompt is too short';
  if (trimmed.length > 2000) return 'Prompt is too long (max 2000 chars)';
  return null;
}

const TONES = {
  professional: 'professional, polished, authoritative',
  casual: 'casual, conversational, relaxed',
  persuasive: 'persuasive, marketing-focused, with a strong call-to-action',
  friendly: 'warm, friendly, approachable',
};

const PLATFORMS = {
  linkedin: {
    label: 'LinkedIn',
    rules: [
      'Format as a LinkedIn post: scroll-stopping 1-line hook, then a structured body.',
      'Use short paragraphs (2-3 lines max) and clear section headings (use Markdown ## for H2 and ### for H3).',
      'Include 2-4 bullet point lists (use Markdown "- " bullets) for scannable takeaways.',
      'End with a thought-provoking question to drive comments and engagement.',
      'After the post, add exactly 4-6 relevant hashtags on a single line, prefixed with #.',
      'Target length: 180-260 words. No emoji walls — at most 2-3 tasteful emoji in the whole post.',
      'Tone is business-savvy but human. No corporate jargon. No hedging.',
    ].join(' '),
  },
  instagram: {
    label: 'Instagram',
    rules: [
      'Format as an Instagram caption: punchy attention-grabbing first line.',
      'Keep it short and snappy: 60-110 words max.',
      'Use line breaks generously (single sentence per line where it adds rhythm).',
      'Use 4-7 emoji throughout to make it lively, not at the end.',
      'End with a clear CTA in 1 line (e.g. "Save this 🔖", "Tag a friend 👇", "DM us").',
      'After the caption, leave one blank line, then add 12-18 trending and relevant hashtags on the same line, mixing broad + niche.',
      'No headings, no bullet points (Instagram is plain caption format).',
      'Tone is energetic, real, scroll-friendly.',
    ].join(' '),
  },
  personal: {
    label: 'Personal',
    rules: [
      'Format as clean, readable personal content (blog/journal/explainer).',
      'Use Markdown ## for the main heading and ### for sub-sections.',
      'Use short paragraphs and bullet lists (Markdown "- ") wherever it improves clarity.',
      'Plain language. No marketing fluff. No CTA. No hashtags.',
      'Aim for natural, human-sounding flow — like a knowledgeable friend explaining something.',
      'Length: match what the user asks; otherwise default to 250-400 words.',
    ].join(' '),
  },
};

function buildSystemInstruction(tone, platform) {
  const toneText = TONES[tone] || TONES.professional;
  const platformDef = PLATFORMS[platform] || PLATFORMS.personal;

  return [
    'You are a senior content writer producing publication-ready content.',
    `The desired tone is ${toneText}.`,
    `The target platform is ${platformDef.label}.`,
    `Platform rules: ${platformDef.rules}`,
    'Write content that feels authentic and human. Avoid robotic phrasing, generic openers ("In today\'s fast-paced world..."), or AI tells.',
    'Output the final content only — no preamble, no "here is your post", no closing notes about what you did.',
  ].join('\n');
}

async function callGemini(prompt, tone, platform) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on the server');
    err.status = 500;
    throw err;
  }

  const systemInstruction = buildSystemInstruction(tone, platform);

  const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.85,
        maxOutputTokens: 4096,
        thinkingConfig: { thinkingBudget: 0 },
      },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    const err = new Error(`Gemini API error: ${text.slice(0, 200)}`);
    err.status = response.status === 429 ? 429 : 502;
    throw err;
  }

  const data = await response.json();
  const candidate = data?.candidates?.[0];
  const parts = candidate?.content?.parts || [];
  const output = parts
    .map((p) => p?.text || '')
    .filter(Boolean)
    .join('\n')
    .trim();

  if (!output) {
    const reason = candidate?.finishReason || 'no candidate';
    const err = new Error(`Gemini returned no text (finishReason: ${reason})`);
    err.status = 502;
    throw err;
  }
  return output;
}

const IMAGE_STYLES = {
  realistic: {
    label: 'Realistic',
    model: 'flux-realism',
    width: 1024,
    height: 1024,
    suffix:
      'photorealistic, natural skin tones, 50mm lens, soft daylight, sharp focus, hyper-detailed',
    negative: 'no text, no watermark, no extra fingers, no distorted anatomy',
  },
  cinematic: {
    label: 'Cinematic',
    model: 'flux',
    width: 1280,
    height: 720,
    suffix:
      'cinematic still, anamorphic lens, dramatic lighting, shallow depth of field, film grain, color graded',
    negative: 'no text, no logo, no watermark',
  },
  fashion: {
    label: 'Fashion',
    model: 'flux-realism',
    width: 832,
    height: 1216,
    suffix:
      'editorial fashion photography, magazine cover style, soft beauty lighting, vogue aesthetic, high-end retouch',
    negative: 'no text, no watermark, natural anatomy, no extra limbs',
  },
  anime: {
    label: 'Anime',
    model: 'flux-anime',
    width: 832,
    height: 1216,
    suffix:
      'anime style, cel shading, vibrant colors, studio ghibli inspired, clean line art, expressive eyes',
    negative: 'no realistic skin, no 3d render, no photo',
  },
  product: {
    label: '3D / Product',
    model: 'flux-3d',
    width: 1024,
    height: 1024,
    suffix:
      'studio product shot, soft box lighting, white seamless background, ultra-clean, commercial photography, octane render',
    negative: 'no text, no clutter, no distracting background, no shadow noise',
  },
  digital_art: {
    label: 'Digital Art',
    model: 'flux',
    width: 1024,
    height: 1024,
    suffix:
      'digital painting, concept art, trending on artstation, vibrant palette, illustrative, painterly brushwork',
    negative: 'no photo, no text, no watermark',
  },
  funny: {
    label: 'Funny',
    model: 'flux',
    width: 1024,
    height: 1024,
    suffix:
      'playful cartoon style, exaggerated expression, comedic, meme aesthetic, bright colors, bold outlines',
    negative: 'no text, no realistic skin',
  },
  professional: {
    label: 'Professional',
    model: 'flux-realism',
    width: 1216,
    height: 832,
    suffix:
      'corporate photography, clean modern composition, neutral background, polished, business-appropriate, soft natural light',
    negative: 'no text, no watermark, no clutter',
  },
};

const DEFAULT_IMAGE_STYLE = 'realistic';
const MAX_FINAL_PROMPT_LEN = 700;
const AUTO_ENHANCE_WORD_THRESHOLD = 12;

function clampPrompt(s) {
  if (s.length <= MAX_FINAL_PROMPT_LEN) return s;
  return s.slice(0, MAX_FINAL_PROMPT_LEN).trimEnd();
}

async function expandShortPrompt(rawPrompt, styleLabel) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return rawPrompt;

  const wordCount = rawPrompt.trim().split(/\s+/).length;
  if (wordCount >= AUTO_ENHANCE_WORD_THRESHOLD) return rawPrompt;

  const systemInstruction = [
    'You are an expert image-prompt engineer.',
    `Expand the user's short idea into a vivid, structured image prompt for the "${styleLabel}" style.`,
    'Rules: a single sentence, max 55 words. Cover subject, action, setting, key visual details, lighting, mood, and a camera or lens hint where it fits.',
    'Do NOT add quality keywords like "4k", "highly detailed", "masterpiece" — those are appended separately.',
    'Do NOT add a style label like "cinematic" or "anime" — that is appended separately.',
    'Output the expanded prompt ONLY. No quotes, no preamble, no explanation.',
  ].join(' ');

  try {
    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ parts: [{ text: rawPrompt }] }],
        generationConfig: {
          temperature: 0.9,
          maxOutputTokens: 256,
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    });
    if (!response.ok) return rawPrompt;
    const data = await response.json();
    const expanded = (data?.candidates?.[0]?.content?.parts || [])
      .map((p) => p?.text || '')
      .join(' ')
      .trim()
      .replace(/^["']|["']$/g, '');
    if (!expanded || expanded.length < rawPrompt.length) return rawPrompt;
    return expanded;
  } catch (err) {
    console.error('Prompt expansion failed:', err.message);
    return rawPrompt;
  }
}

function buildEnhancedPrompt(workingPrompt, styleKey) {
  const style = IMAGE_STYLES[styleKey] || IMAGE_STYLES[DEFAULT_IMAGE_STYLE];
  const base = workingPrompt.trim().replace(/[.\s]+$/, '');
  return clampPrompt(`${base}. ${style.suffix}. Avoid: ${style.negative}.`);
}

function buildPollinationsUrl(finalPrompt, styleKey) {
  const style = IMAGE_STYLES[styleKey] || IMAGE_STYLES[DEFAULT_IMAGE_STYLE];
  const encoded = encodeURIComponent(finalPrompt);
  const seed = Math.floor(Math.random() * 1_000_000);
  const params = new URLSearchParams({
    model: style.model,
    width: String(style.width),
    height: String(style.height),
    nologo: 'true',
    seed: String(seed),
  });
  return `${POLLINATIONS_BASE}/${encoded}?${params.toString()}`;
}

async function prewarmImage(url, timeoutMs = 60000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'image/*' },
    });
    if (!response.ok) {
      throw new Error(`Pollinations returned ${response.status}`);
    }
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.startsWith('image/')) {
      throw new Error(`Unexpected content-type: ${contentType}`);
    }
    await response.arrayBuffer();
  } finally {
    clearTimeout(timer);
  }
}

exports.content = async (req, res) => {
  try {
    const { prompt, tone, platform } = req.body || {};
    const error = validatePrompt(prompt);
    if (error) return res.status(400).json({ message: error });

    const safeTone = TONES[tone] ? tone : 'professional';
    const safePlatform = PLATFORMS[platform] ? platform : 'personal';

    const deducted = await userModel.deductCredits(req.user.id, TEXT_CREDIT_COST);
    if (!deducted) {
      return res.status(402).json({ message: 'Not enough credits' });
    }

    let output;
    try {
      output = await callGemini(prompt.trim(), safeTone, safePlatform);
    } catch (err) {
      await userModel.refundCredits(req.user.id, TEXT_CREDIT_COST);
      console.error('Gemini call failed:', err.message);
      return res
        .status(err.status || 502)
        .json({ message: 'Text generation failed. Please try again.' });
    }

    await generationModel.create({
      user_id: req.user.id,
      type: 'text',
      prompt: prompt.trim(),
      output,
      credits_used: TEXT_CREDIT_COST,
    });

    const credits = await userModel.getCredits(req.user.id);
    return res.json({
      type: 'text',
      output,
      credits,
      credits_used: TEXT_CREDIT_COST,
      tone: safeTone,
      platform: safePlatform,
    });
  } catch (err) {
    console.error('generate content error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.image = async (req, res) => {
  try {
    const { prompt, style, auto_enhance } = req.body || {};
    const error = validatePrompt(prompt);
    if (error) return res.status(400).json({ message: error });

    const safeStyle = IMAGE_STYLES[style] ? style : DEFAULT_IMAGE_STYLE;
    const enableAutoEnhance = auto_enhance !== false;
    const rawPrompt = prompt.trim();

    const deducted = await userModel.deductCredits(req.user.id, IMAGE_CREDIT_COST);
    if (!deducted) {
      return res.status(402).json({ message: 'Not enough credits' });
    }

    let workingPrompt = rawPrompt;
    if (enableAutoEnhance) {
      workingPrompt = await expandShortPrompt(
        rawPrompt,
        IMAGE_STYLES[safeStyle].label
      );
    }

    const finalPrompt = buildEnhancedPrompt(workingPrompt, safeStyle);
    const imageUrl = buildPollinationsUrl(finalPrompt, safeStyle);

    try {
      await prewarmImage(imageUrl);
    } catch (err) {
      await userModel.refundCredits(req.user.id, IMAGE_CREDIT_COST);
      console.error('Pollinations prewarm failed:', err.message);
      return res.status(502).json({
        message: 'Image generation service is busy. Please try again in a moment.',
      });
    }

    await generationModel.create({
      user_id: req.user.id,
      type: 'image',
      prompt: rawPrompt,
      output: imageUrl,
      credits_used: IMAGE_CREDIT_COST,
    });

    const credits = await userModel.getCredits(req.user.id);
    return res.json({
      type: 'image',
      output: imageUrl,
      credits,
      credits_used: IMAGE_CREDIT_COST,
      style: safeStyle,
    });
  } catch (err) {
    console.error('generate image error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.history = async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 30, 100);
    const items = await generationModel.listByUser(req.user.id, limit);
    return res.json({ items });
  } catch (err) {
    console.error('generate history error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
