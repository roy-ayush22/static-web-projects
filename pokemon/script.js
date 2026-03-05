const submitButton = document.getElementById("submit-button");

const fetchData = async () => {
  const noOfCards = document.getElementById("number-card").value;
  const pokemonCatogory = document.getElementById("category-card").value;

  const dataResponse = await fetch(
    `https://pokeapi.co/api/v2/type/${pokemonCatogory}`,
  );
  const jsonResponse = await dataResponse.json();

  const pokemonList = jsonResponse.pokemon.slice(0, noOfCards);

  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";

  for (let i = 0; i < pokemonList.length; i++) {
    const pokemonUrl = pokemonList[i].pokemon.url;
    const response = await fetch(pokemonUrl);
    const data = await response.json();

    const name = data.name;
    const image = data.sprites.front_default;
    const abilities = data.abilities.map((a) => a.ability.name);

    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${image}" alt="${name}" />
      <h2>${name}</h2>
      <p>Abilities: ${abilities.join(", ")}</p>
    `;
    cardContainer.appendChild(card);
  }
};

submitButton.addEventListener("click", fetchData);
