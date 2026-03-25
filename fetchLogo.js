const https = require('https');
const fs = require('fs');

const apiUrl = 'https://en.wikipedia.org/w/api.php?action=query&titles=Lovely_Professional_University&prop=pageimages&format=json&pithumbsize=500';

https.get(apiUrl, { headers: { 'User-Agent': 'NodeJS Server' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      const pages = json.query.pages;
      const pageId = Object.keys(pages)[0];
      if (pages[pageId] && pages[pageId].thumbnail) {
        const imageUrl = pages[pageId].thumbnail.source;
        const file = fs.createWriteStream('./src/assets/images/lpuLogo.png');
        https.get(imageUrl, { headers: { 'User-Agent': 'NodeJS Server' } }, (response) => {
          response.pipe(file);
          file.on('finish', () => {
            file.close();
            console.log('Downloaded LPU logo successfully!');
          });
        });
      } else {
        console.log('No thumbnail found.');
      }
    } catch(e) {
      console.log('Error parsing JSON:', e.message);
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
