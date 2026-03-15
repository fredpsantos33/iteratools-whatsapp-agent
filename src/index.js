require('dotenv').config();
const express = require('express');
const whatsapp = require('./whatsapp');
const agent = require('./agent');

const app = express();
app.use(express.json());

// Webhook verification
app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.send(req.query['hub.challenge']);
  }
  res.sendStatus(403);
});

// Handle incoming messages
app.post('/webhook', async (req, res) => {
  res.sendStatus(200); // Acknowledge immediately

  try {
    const entry = req.body.entry?.[0]?.changes?.[0]?.value;
    const message = entry?.messages?.[0];
    if (!message || message.type !== 'text') return;

    const from = message.from;
    const text = message.text.body;

    console.log(`[${from}]: ${text}`);

    const response = await agent.process(text);

    if (response.type === 'text') {
      await whatsapp.sendText(from, response.content);
    } else if (response.type === 'image') {
      await whatsapp.sendImage(from, response.content, response.caption);
    } else if (response.type === 'audio') {
      // For audio: upload to WhatsApp media first (simplified here)
      await whatsapp.sendText(from, '🔊 (TTS audio ready — upload to WhatsApp media API to send)');
    }
  } catch (err) {
    console.error('Agent error:', err.message);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`WhatsApp agent running on port ${PORT}`));
