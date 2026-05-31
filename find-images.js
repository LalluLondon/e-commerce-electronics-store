const fs = require('fs');
const https = require('https');

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function searchImage(query) {
  try {
    // Search duckduckgo HTML version
    const html = await fetchHTML(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query + ' "png" OR "jpg"')}`);
    // DuckDuckGo image results are usually in the format: //external-content.duckduckgo.com/iu/?u=...
    const match = html.match(/\/\/external-content\.duckduckgo\.com\/iu\/\?u=([^&"']+)/);
    if (match) {
      return decodeURIComponent(match[1]);
    }
    return null;
  } catch (err) {
    return null;
  }
}

async function main() {
  const queries = [
    "LG Dual Inverter 1.5 Ton AC front view white background",
    "Voltas 1.5 Ton Inverter AC front view white background",
    "Daikin 1.5 Ton Split AC front view white background",
    "Samsung WindFree AC front view white background",
    "Blue Star Inverter AC front view white background",
    "Symphony Diet 3D cooler white background",
    "Bajaj PX97 Torque cooler white background",
    "Crompton Ozone Desert Cooler white background",
    "Havells Celia Cooler white background",
    "Orient Electric AeroCool white background"
  ];

  const results = {};
  for (const q of queries) {
    const url = await searchImage(q);
    results[q] = url;
    console.log(`${q} => ${url}`);
    // sleep to prevent rate limiting
    await new Promise(r => setTimeout(r, 2000));
  }
  
  fs.writeFileSync('image-results.json', JSON.stringify(results, null, 2));
}

main();
