const TelegramBot = require('node-telegram-bot-api');

// replace with your real bot token from @BotFather
const token = 'YOUR_BOT_TOKEN';
const bot = new TelegramBot(token, { polling: true });

// list of forbidden words (lowercase)
const blacklist = ['badword1', 'badword2'];

// listen for all messages
bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const messageId = msg.message_id;
  const text = msg.text?.toLowerCase() || '';

  // check if message contains any blacklisted word
  const containsForbidden = blacklist.some(word => text.includes(word));

  if (containsForbidden) {
    try {
      await bot.deleteMessage(chatId, messageId);
      console.log(`Deleted message from ${msg.from.username || msg.from.first_name}`);
    } catch (err) {
      console.error('Failed to delete message:', err.message);
    }
  }
});
