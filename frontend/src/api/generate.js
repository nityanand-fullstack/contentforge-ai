import client from './client';

export async function generateContent(prompt, options = {}) {
  const { tone, platform } = options;
  const { data } = await client.post('/generate/content', {
    prompt,
    tone,
    platform,
  });
  return data;
}

export async function generateImage(prompt, options = {}) {
  const { style, autoEnhance } = options;
  const { data } = await client.post('/generate/image', {
    prompt,
    style,
    auto_enhance: autoEnhance,
  });
  return data;
}

export async function fetchHistory(limit = 30) {
  const { data } = await client.get('/generate/history', { params: { limit } });
  return data.items;
}

export async function fetchMe() {
  const { data } = await client.get('/me');
  return data.user;
}
