const { Telegraf } = require('telegraf')

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN)

async function sendTelegramMessage(message) {
  try {
    await bot.telegram.sendMessage(
      process.env.TELEGRAM_CHAT_ID,
      message
    )

    console.log('Telegram alert sent')
  } catch (error) {
    console.log('Telegram error:', error)
  }
}

module.exports = sendTelegramMessage