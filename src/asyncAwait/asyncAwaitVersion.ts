import https from 'https';

function fetchData(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', (err) => reject(err));
  });
}

async function main() {
  try {
    const weather = await fetchData('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true');
    console.log('Weather:', weather.current_weather);
    const news = await fetchData('https://dummyjson.com/posts');
    console.log('News:', news.posts.slice(0, 5));
  } catch (err) {
    console.error('Error:', err);
  }
}

main();
