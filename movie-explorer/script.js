const button = document.getElementById("fetch-movies");

async function fetchMovieData() {
  try {
    const response = await fetch(
      "https://api.themoviedb.org/3/discover/movie",
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: "",
        },
      },
    );
    console.log("Response status:", response.status);
    const parsedData = await response.json();
    console.log(parsedData);
  } catch (error) {
    console.error("Error:", error);
  }
}

button.onclick = fetchMovieData;
