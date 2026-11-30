const { GoogleGenAI } = require('../backend/node_modules/@google/genai');
const dotenv = require('../backend/node_modules/dotenv');
dotenv.config({ path: 'backend/.env' });

console.log('Testing Gemini API key:', process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.slice(0, 10) + '...' : 'NONE');

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
  try {
    const res = await client.interactions.create({
      model: 'gemini-3.8-flash',
      input: 'You are an expert culinary translator. Translate the following cooking step instruction directly and naturally into Telugu (use proper Telugu script). Return ONLY the translation in Telugu script with no extra notes or English words:\n\n"Wash and cook the dal."'
    });
    console.log('Result:', res.output_text);
    console.log('Outputs:', JSON.stringify(res.outputs, null, 2));
  } catch (e) {
    console.log('Error caught:', e.message || e);
    if (e.status) console.log('Status:', e.status);
    if (e.response) console.log('Response:', e.response);
  }
}

test();
