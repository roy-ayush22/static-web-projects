const button = document.getElementById("submit-button");

button.addEventListener("click", async function () {
  const numberOfCards = document.getElementById("number-card").value;
  const category = document.getElementById("category-card").value;

  // Step 1: fetch all pokemon of that type
  const typeResponse = await fetch(`https://pokeapi.co/api/v2/type/${category}`);
  const typeData = await typeResponse.json();

  // Step 2: get the list of pokemon of that type
  const pokemonList = typeData.pokemon.slice(0, numberOfCards);

  // Step 3: fetch individual pokemon data
  for (let i = 0; i < pokemonList.length; i++) {
    const pokemonUrl = pokemonList[i].pokemon.url;
    const response = await fetch(pokemonUrl);
    const data = await response.json();

    const name = data.name;
    const image = data.sprites.front_default;
    const abilities = data.abilities.map((a) => a.ability.name).join(", ");

    console.log(name, image, abilities);
  }
});
