const express = require("express");
const dotenv = require("dotenv");
const app = express();
app.use(express.json());
app.use(express.static("public"));

dotenv.config();
const TOKEN = process.env.API_TOKEN;

app.get("/movies", async (req, res) => {
  const data = await fetch(
    "https://api.themoviedb.org/3/account/22857309/favorite/movies",
    {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
    },
  );
  console.log("response status", data.status);
  const parsedData = await data.json();
  res.json(parsedData);
  //   console.log(parsedData);
});

app.listen(5501);
