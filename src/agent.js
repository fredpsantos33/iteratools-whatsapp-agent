const tools = require('./iteratools');

function classify(text) {
  const lower = text.toLowerCase();
  if (/\b(search|find|look up|news|what is|who is)\b/.test(lower)) return 'search';
  if (/\b(image|generate|create|draw|picture|photo)\b/.test(lower)) return 'image';
  if (/\b(say|speak|voice|audio|tts|read|pronounce)\b/.test(lower)) return 'tts';
  if (/\b(summarize|summary|scrape|read url|what does .* say)\b/.test(lower)) return 'scrape';
  if (/\b(sentiment|feeling|emotion|positive|negative)\b/.test(lower)) return 'sentiment';
  return 'search'; // default
}

function extractQuery(text) {
  return text.replace(/^(search for|find|generate|image of|say|summarize|analyze sentiment of)/i, '').trim();
}

module.exports = {
  async process(message) {
    const intent = classify(message);
    const query = extractQuery(message);

    switch (intent) {
      case 'search':
        return { type: 'text', content: `🔍 *Search results for "${query}":*\n\n${await tools.search(query)}` };
      case 'image':
        return { type: 'image', content: await tools.generateImage(query), caption: `🎨 ${query}` };
      case 'tts':
        return { type: 'audio', content: await tools.tts(query) };
      case 'scrape':
        return { type: 'text', content: `📄 *Summary:*\n\n${await tools.scrape(query)}` };
      case 'sentiment':
        const result = await tools.sentiment(query);
        return { type: 'text', content: `📊 Sentiment: *${result.sentiment}* (${Math.round(result.score * 100)}% confidence)` };
      default:
        return { type: 'text', content: await tools.search(message) };
    }
  }
};
