
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/apod', async (req, res) => {
  try {
    const date = req.query.date;
    const apiKey = "DEMO_KEY";
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.json({ error: "Failed to fetch APOD!" });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));
