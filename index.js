const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'cloro.aternos.me',
  username: 'BotCloro',
  version: '1.20.4',
  auth: 'offline'
});

let antiAfkInterval = null;

bot.on('spawn', () => {
  console.log('BotCloro conectado al servidor.');

  // Limpiar intervalo previo si existiera
  if (antiAfkInterval) clearInterval(antiAfkInterval);

  // Ejecutar rutina anti-AFK cada 15 segundos
  antiAfkInterval = setInterval(() => {
    const direcciones = ['forward', 'back', 'left', 'right'];
    const direccionAleatoria = direcciones[Math.floor(Math.random() * direcciones.length)];

    // Girar la cámara a un ángulo aleatorio
    const yaw = Math.random() * Math.PI * 2;
    const pitch = (Math.random() - 0.5) * Math.PI;
    bot.look(yaw, pitch, false);

    // Activar movimiento y salto
    bot.setControlState(direccionAleatoria, true);
    bot.setControlState('jump', true);

    // Detener movimiento y salto después de medio segundo (500 ms)
    setTimeout(() => {
      bot.setControlState(direccionAleatoria, false);
      bot.setControlState('jump', false);
    }, 500);

  }, 15000);
});

const manejarDesconexion = (motivo) => {
  console.log(`Desconectado (${motivo}). Cerrando proceso en 10 segundos para reiniciar...`);
  if (antiAfkInterval) clearInterval(antiAfkInterval);

  setTimeout(() => {
    process.exit(1);
  }, 10000);
};

bot.on('kicked', (reason) => {
  manejarDesconexion(`Expulsado: ${reason}`);
});

bot.on('end', (reason) => {
  manejarDesconexion(`Conexión finalizada: ${reason}`);
});

bot.on('error', (err) => {
  console.error('Error en el bot:', err);
});


