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

fetchData('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true')
  .then(weather => {
    console.log('Weather:', weather.current_weather);
    return fetchData('https://dummyjson.com/posts');
  })
  .then(news => {
    console.log('News:', news.posts.slice(0, 5));
  })
  .catch(err => console.error('Error:', err));

Promise.all([
  fetchData('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true'),
  fetchData('https://dummyjson.com/posts')
]).then(([weather, news]) => {
  console.log('Promise.all Results:', { weather: weather.current_weather, news: news.posts.slice(0, 5) });
});

Promise.race([
  fetchData('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true'),
  fetchData('https://dummyjson.com/posts')
]).then(result => {
  console.log('Promise.race Result:', result);
});
