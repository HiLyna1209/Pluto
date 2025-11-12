
const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel, getVoiceConnection } = require('@discordjs/voice');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once('ready', () => {
  console.log(`Bot conectado como ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const guildId = message.guild.id;
  const channel = message.member?.voice?.channel;

  if (message.content === '!join') {
    if (!channel) {
      return message.reply('Debes estar en un canal de voz.');
    }

    joinVoiceChannel({
      channelId: channel.id,
      guildId: guildId,
      adapterCreator: channel.guild.voiceAdapterCreator,
      selfDeaf: true,
      selfMute: true
    });

    message.reply('Bot unido al canal de voz.');
  }

  if (message.content === 'bb!leave') {
    const connection = getVoiceConnection(guildId);
    if (connection) {
      connection.destroy();
      message.reply('Bot desconectado del canal de voz.');
    } else {
      message.reply('No estoy en ningún canal de voz.');
    }
  }
});

client.login('MTQzODA4MjYwMzE0NzIwMjYxMA.GrrvoT.sLO1v3vpuQyxCHooCFU3egL5TMaLTJjyAbqHtU');
