const puppeteer = require('puppeteer')

async function checkStock(url) {
  let browser

  try {
    browser = await puppeteer.launch({
      headless: true
    })

    const page = await browser.newPage()

    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 60000
    })

    const html = await page.content()

    const inStock =
      html.includes('Add to Cart') ||
      html.includes('ADD TO CART') ||
      html.includes('Buy Now')

    return {
      success: true,
      inStock
    }
  } catch (error) {
    console.log('Stock check error:', error)

    return {
      success: false,
      inStock: false
    }
  } finally {
    if (browser) {
      await browser.close()
    }
  }
}

module.exports = checkStock