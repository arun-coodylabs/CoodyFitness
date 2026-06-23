import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  timeout: 120000,  // 2 min — large fitness plans take time
  maxRetries: 2,
});

export default openai;
