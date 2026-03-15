const axios = require('axios');

const WA_API = `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_ID}`;
const headers = {
  'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
  'Content-Type': 'application/json'
};

module.exports = {
  async sendText(to, text) {
    await axios.post(`${WA_API}/messages`, {
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body: text }
    }, { headers });
  },

  async sendImage(to, imageUrl, caption = '') {
    await axios.post(`${WA_API}/messages`, {
      messaging_product: 'whatsapp',
      to,
      type: 'image',
      image: { link: imageUrl, caption }
    }, { headers });
  }
};
