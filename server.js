const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const cors = require("cors");
const{URL}=require("url");


const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static("public"));
app.use(express.json());

app.post("/scrape", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || !url.startsWith("http")) {
      return res.status(400).json({ error: "Please provide a valid URL." });
    }

    const response = await axios.get(url, { timeout: 10000 });
    const html = response.data;
    const $ = cheerio.load(html);

    // Get all text from body
    const text = $("body").text().replace(/\s+/g, " ").trim();

    // Get all links
    const links = [];
    $("a").each((i, el) => {
      const link = $(el).attr("href");
      // if (link) links.push(new URL(link,url).href);
      if(link) links.push(html);
    });

    // const images=[];
    // $("img").each((i,el)=>{
    //     let imgSrc=$(el).attr("src");
    //     if(imgSrc){
    //         images.push(new URL(imgSrc,url).href);
    //     }
    // });
    res.json({ text, links, html });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to scrape website." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
