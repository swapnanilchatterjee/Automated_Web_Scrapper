const express = require('express');
const scrapeddata = require('./url');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/scrape', async (req, res) => {
  try {
    const filePath = await scrapeddata(); // ✅ filePath will now be defined
    res.download(filePath); // Send the CSV file for download
  } catch (err) {
    console.error('Error:', err.message);
    res.status(500).json({ error: 'Scraping failed' });
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000/scrape');
});
