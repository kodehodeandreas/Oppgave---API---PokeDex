const listContainer = document.getElementById("pokemon-list");
const detailsContainer = document.getElementById("pokemon-details");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

// Hent liste med Pokemon
async function getPokemonList(limit = 100) {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}`
    );
    const data = await response.json();

    listContainer.innerHTML = "";
    detailsContainer.innerHTML = "";

    data.results.forEach((pokemon) => {
      const card = document.createElement("div");
      card.classList.add("pokemon-card");
      card.textContent = pokemon.name;
      card.addEventListener("click", () => getPokemonDetails(pokemon.name));
      listContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Feil ved henting av liste:", error);
  }
}
/*Funksjonen getPokemonList henter en liste med Pokémon fra API-et asynkront:

limit=10 er default og styrer hvor mange vi henter.
await fetch(...) gjør et HTTP-kall for å hente data.
await response.json() gjør om JSON-data til et JavaScript-objekt.

Nullstiller listContainer og detailsContainer.
Bruker .forEach() på data.results.

For hver Pokémon:

Lager en <div> som et "kort".
Setter navn som tekst.
Legger til en klikk-eventlistener som henter detaljer for den Pokémon-en.
Legger kortet inn i liste-containeren.

Hvis noe går galt, fanges det i catch og feilmelding logges i konsollen.

 */

// Hent detaljer for en spesifikk Pokemon
async function getPokemonDetails(name) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok) throw new Error("Pokémon ikke funnet");

    const data = await response.json();
    detailsContainer.innerHTML = `
      <div class="pokemon-details">
        <h2>${data.name}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p><strong>Høyde:</strong> ${data.height}</p>
        <p><strong>Vekt:</strong> ${data.weight}</p>
        <p><strong>Typer:</strong> ${data.types
          .map((t) => t.type.name)
          .join(", ")}</p>
      </div>
    `;
  } catch (error) {
    detailsContainer.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
/*getPokemonDetails henter detaljer for én Pokémon basert på navnet.

Gjør en fetch mot pokemon/{name} endpoint.
Sjekker om responsen er OK (response.ok).
Hvis ikke OK, kaster en feil som fanges i catch.
Hvis OK, parses JSON og data brukes for å vise detaljer:

Navn
Bilde
Høyde og vekt
Typer

Hvis feil, viser en rød feilmelding i detalj-delen.

 */

// Søk
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  if (query) {
    getPokemonDetails(query);
  }
});
/*Dette legger til en eventlistener på søkeskjemaet.
Når bruker trykker "Søk" (submit), stopper vi siden fra å laste på nytt (event.preventDefault()).
Henter verdien fra tekstfeltet, fjerner ekstra mellomrom og gjør den små bokstaver.
Hvis input ikke er tomt, kaller vi getPokemonDetails for søket. */

// Start
getPokemonList();

/*
Du starter med å hente en liste på 10 Pokémon, viser dem som kort.

Brukeren kan klikke på et kort for å hente detaljer om den Pokémon-en.

Brukeren kan også søke på Pokémon-navn i tekstfeltet for å få opp detaljene.

Koden bruker async/await for å håndtere API-kall.

Dynamisk DOM-manipulering oppretter innhold på siden.
 */
