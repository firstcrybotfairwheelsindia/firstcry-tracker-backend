const cron = require('node-cron')

const prisma = require('../db/prisma')

const checkStock = require('../services/stockChecker')

const sendTelegramMessage = require('../services/telegramService')

async function runStockChecker() {
  console.log('Running stock checker...')

  const trackers = await prisma.tracker.findMany({
    where: {
      status: 'active'
    }
  })

  for (const tracker of trackers) {
    console.log(`Checking: ${tracker.name}`)

    const result = await checkStock(tracker.url)

    if (!result.success) {
      continue
    }

    const previousStock = tracker.inStock

    await prisma.tracker.update({
      where: {
        id: tracker.id
      },
      data: {
        inStock: result.inStock,
        lastChecked: new Date()
      }
    })

    if (result.inStock) {
      console.log(`${tracker.name} IN STOCK`)

      await prisma.history.create({
        data: {
          trackerId: tracker.id,
          event: 'BACK_IN_STOCK'
        }
      })

      await sendTelegramMessage(
        `🚨 BACK IN STOCK\n\n${tracker.name}\n\n${tracker.url}`
      )
    }

    if (previousStock && !result.inStock) {
      await prisma.history.create({
        data: {
          trackerId: tracker.id,
          event: 'OUT_OF_STOCK'
        }
      })

      console.log(`${tracker.name} OUT OF STOCK`)
    }
  }
}

function startCron() {
  cron.schedule('*/30 * * * * *', async () => {
    await runStockChecker()
  })

  console.log('Stock checker cron started')
}

module.exports = startCron