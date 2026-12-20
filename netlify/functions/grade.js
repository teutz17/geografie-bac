// Netlify Serverless Function for BAC Geografie semantic grading
// Set GEMINI_API_KEY (or OPENAI_API_KEY) in Netlify Dashboard -> Site configuration -> Environment variables.

const GEMINI_MODELS = [
  'gemini-flash-lite-latest',
  'gemini-3-flash-preview',
  'gemini-3.1-flash-lite',
  'gemini-flash-latest'
];

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(payload)
  };
}

function extractJson(text) {
  const raw = (text || '').trim();
  if (!raw) throw new Error('Răspuns gol de la AI.');
  try {
    return JSON.parse(raw);
  } catch (e) {
    const m = raw.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
    throw new Error('Răspuns JSON invalid de la AI.');
  }
}

async function callGemini(apiKey, systemPrompt, userPayload) {
  let lastErr = null;
  for (const modelName of GEMINI_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPayload }] }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: 'application/json'
        }
      })
    });
    if (resp.ok) {
      const data = await resp.json();
      const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return { parsed: extractJson(txt), model: modelName };
    }
    const errText = await resp.text().catch(() => '');
    lastErr = new Error(`Gemini API (${resp.status}): ${errText.slice(0, 160)}`);
    if (resp.status !== 404) throw lastErr;
  }
  throw lastErr || new Error('Nu s-a găsit un model Gemini disponibil.');
}

async function callOpenAI(apiKey, systemPrompt, userPayload) {
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.1,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPayload }
      ]
    })
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`OpenAI API (${resp.status}): ${errText.slice(0, 160)}`);
  }
  const data = await resp.json();
  const txt = data?.choices?.[0]?.message?.content || '';
  return { parsed: extractJson(txt), model: 'gpt-4o-mini' };
}

exports.handler = async function (event) {
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  const openaiKey = (process.env.OPENAI_API_KEY || '').trim();
  const provider = geminiKey ? 'gemini' : (openaiKey ? 'openai' : null);

  // Health/config check: tells the frontend whether server-side AI is active
  if (event.httpMethod === 'GET') {
    return jsonResponse(200, { configured: Boolean(provider), provider });
  }

  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed' });
  }

  if (!provider) {
    return jsonResponse(503, { error: 'Cheia GEMINI_API_KEY nu este configurată în Netlify Environment Variables.' });
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const systemPrompt = String(body.systemPrompt || '');
    const userPayload = String(body.userPayload || '');
    if (!systemPrompt || !userPayload) {
      return jsonResponse(400, { error: 'Cerere invalidă.' });
    }

    const result = provider === 'gemini'
      ? await callGemini(geminiKey, systemPrompt, userPayload)
      : await callOpenAI(openaiKey, systemPrompt, userPayload);

    return jsonResponse(200, {
      ok: true,
      provider,
      model: result.model,
      evaluations: Array.isArray(result.parsed?.evaluations) ? result.parsed.evaluations : []
    });
  } catch (err) {
    return jsonResponse(502, { ok: false, error: err.message || 'Eroare internă la evaluarea AI.' });
  }
};
