const fs = require('fs');

async function scrapeOgImage(url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const match = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
    if (match) return match[1];
    
    // fallback to twitter image
    const match2 = html.match(/<meta\s+name="twitter:image"\s+content="([^"]+)"/i);
    if (match2) return match2[1];
    
    return null;
  } catch (err) {
    console.error(`Failed to fetch ${url}`, err.message);
    return null;
  }
}

async function main() {
  const urls = [
    "https://www.apple.com/in/iphone-17-pro/",
    "https://www.samsung.com/in/smartphones/galaxy-s24-ultra/",
    "https://www.samsung.com/in/smartphones/galaxy-s25-ultra/",
    "https://www.apple.com/in/macbook-air/",
    "https://www.dellstore.com/xps-16-laptop-cda16260cto02mino.html",
    "https://www.oneplus.in/oneplus-nord-6",
    "https://www.asus.com/in/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-a14-2026-fa401ea/",
    "https://www.reliancedigital.in/product/daikin-premium-15-ton-5-star-inverter-split-ac-copper-condenser-atkm50xv-white-mn7hfo-9993851"
  ];

  const results = {};
  for (const url of urls) {
    const img = await scrapeOgImage(url);
    results[url] = img;
    console.log(`URL: ${url} -> Image: ${img}`);
  }
  
  fs.writeFileSync('scraped-images.json', JSON.stringify(results, null, 2));
}

main();
