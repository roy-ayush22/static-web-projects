const button = document.getElementById("fetch-movies");

button.onclick = async () => {
  const res = await fetch("/movies");
  const details = await res.json();

  console.log(details);
};
