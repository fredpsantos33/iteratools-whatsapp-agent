const axios = require('axios');

const BASE_URL = 'https://api.iteratools.com';
const client = axios.create({
  baseURL: BASE_URL,
  headers: { 'x-api-key': process.env.ITERATOOLS_API_KEY }
});

module.exports = {
  async search(query) {
    const { data } = await client.post('/tools/search', { query, num_results: 5 });
    return data.results?.map(r => `• ${r.title}: ${r.snippet}`).join('\n') || 'No results';
  },

  async generateImage(prompt) {
    const { data } = await client.post('/tools/image-gen', { prompt, size: '512x512' });
    return data.url;
  },

  async tts(text, voice = 'pt-BR-AntonioNeural') {
    const { data } = await client.post('/tools/tts', { text, voice }, { responseType: 'arraybuffer' });
    return Buffer.from(data);
  },

  async scrape(url) {
    const { data } = await client.post('/tools/scrape', { url, extract_text: true });
    return data.text?.slice(0, 1000) || 'Could not scrape';
  },

  async sentiment(text) {
    const { data } = await client.post('/tools/sentiment', { text });
    return data;
  }
};
