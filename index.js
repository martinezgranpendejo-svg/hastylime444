const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'cloro.aternos.me',
  username: 'BotCloro',
  auth: 'offline'
});

bot.on('spawn', () => {
  console.log('Bot conectado al servidor');
});

bot.on('kicked', (reason) => {
  console.log('Expulsado:', reason);
});

bot.on('error', (err) => {
  console.log('Error:', err);
});

