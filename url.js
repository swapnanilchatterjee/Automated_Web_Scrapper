const axios = require('axios');
const fs = require('fs');
const { Parser } = require('json2csv');

const BASE_URL = 'https://www.scrapethissite.com/pages/ajax-javascript/';
const YEARS = [2010, 2011, 2012, 2013, 2014, 2015]; // You can change this list

async function fetchYearData(year) {
  try {
    const res = await axios.get(`${BASE_URL}?year=${year}`, {
      headers: { 'Accept': 'application/json' }
    });

    if (!Array.isArray(res.data)) {
      throw new Error(`Unexpected response for year ${year}: not an array`);
    }

    return res.data.map(movie => ({
      year: movie.year,
      title: movie.title,
      nominations: movie.nominations,
      awards: movie.awards,
      best_picture: movie.best_picture
    }));
  } catch (err) {
    console.error(` Error fetching year ${year}:`, err.message);
    return [];
  }
}

async function scrapeAllYears() {
  const allMovies = [];

  for (const year of YEARS) {
    console.log(` Fetching data for year ${year}...`);
    const yearMovies = await fetchYearData(year);
    allMovies.push(...yearMovies);
  }

  const fields = ['year', 'title', 'nominations', 'awards', 'best_picture'];
  const parser = new Parser({ fields });
  const csv = parser.parse(allMovies);

  const filePath = './movies.csv';
  fs.writeFileSync(filePath, csv);

  console.log(` Scraping complete. Data saved to ${filePath}`);
  return filePath;
}

module.exports = scrapeAllYears;
