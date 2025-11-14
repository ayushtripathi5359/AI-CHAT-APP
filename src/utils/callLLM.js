export default async function callLLM(prompt, signal) {
const API_URL = import.meta.env.VITE_LLM_API_URL;
const API_KEY = import.meta.env.VITE_LLM_API_KEY;


// Local dev mock when env not provided
if (!API_URL || !API_KEY) {
await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));
if (Math.random() < 0.12) throw new Error('Simulated LLM failure');
return `Mock reply — ${prompt.slice(0, 240)}${prompt.length > 240 ? '...' : ''}`;
}


const payload = { contents: [{ role: 'user', parts: [{ text: prompt }] }] };
const res = await fetch(`${API_URL}?key=${API_KEY}`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(payload),
signal,
});


if (!res.ok) {
const text = await res.text();
throw new Error(`LLM error ${res.status}: ${text}`);
}


const data = await res.json();
return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No reply';
}