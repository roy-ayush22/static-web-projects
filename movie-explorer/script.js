const button = document.getElementById("fetch-movies");

const fetchMovieData = async () => {
  const data = await fetch(
    "https://api.themoviedb.org/3/account/{account_id}/favorite/movies",
    {
      method: "GET",
      headers: {
        accept: "application/json",
        // "content-type": "application/json",
        Authorization: "",
      },
      // body: JSON.stringify({
      //   media_type: "movie",
      //   media_id: 550,
      //   favorite: true,
      // }),
    },
  );
  console.log("response status", data.status);
  const parsedData = await data.json();
  console.log("data parsed");
  console.log(parsedData);
};

button.onclick = fetchMovieData;
