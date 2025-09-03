// apiConfig.ts

const API_BASE_URL = process.env.PROXY_URL || 'http://localhost:5001';

export async function getTikTokRecipe(tiktokUrl: string) {
  const res = await fetch(`${API_BASE_URL}/tiktok-recipe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ link: tiktokUrl }),
  });
  if (!res.ok) throw new Error('API error');
  return res.json();
}
