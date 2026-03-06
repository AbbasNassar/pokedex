import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  const pokemonName = args[0];
  if (!pokemonName) {
    console.log("Please provide a Pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

  // Higher base_experience = harder to catch
  // base_experience typically ranges from ~36 to ~608
  const catchChance = 1 - pokemon.base_experience / 700;
  const caught = Math.random() < catchChance;

  if (caught) {
    console.log(`${pokemonName} was caught!`);
    state.pokedex[pokemonName] = pokemon;
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
