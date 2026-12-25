import type { PokemonTypeName } from '@/lib/types/pokemon';

export interface FamousPokemon {
  id: number;
  name: string;
  /** The first type of the Pokemon, it gives the card its color */
  type: PokemonTypeName;
}

const p = (id: number, name: string, type: PokemonTypeName): FamousPokemon => ({ id, name, type });

/*
 * Names and types of the Pokemon on the home page. They never change, so they are part of the page:
 * asking PokeAPI for them took thirty requests, and the cards appeared late and moved the text.
 */
export const HERO_POKEMON = [
  p(25, 'pikachu', 'electric'),
  p(1, 'bulbasaur', 'grass'),
  p(4, 'charmander', 'fire'),
  p(7, 'squirtle', 'water'),
  p(150, 'mewtwo', 'psychic'),
  p(133, 'eevee', 'normal'),
];

// Разнообразные покемоны разных типов (перемешаны для разнообразия цветов)
export const SHOWCASE_ROW_1 = [
  p(25, 'pikachu', 'electric'),
  p(6, 'charizard', 'fire'),
  p(131, 'lapras', 'water'),
  p(94, 'gengar', 'ghost'),
  p(3, 'venusaur', 'grass'),
  p(149, 'dragonite', 'dragon'),
  p(143, 'snorlax', 'normal'),
  p(38, 'ninetales', 'fire'),
  p(134, 'vaporeon', 'water'),
  p(65, 'alakazam', 'psychic'),
  p(59, 'arcanine', 'fire'),
  p(130, 'gyarados', 'water'),
  p(145, 'zapdos', 'electric'),
  p(248, 'tyranitar', 'rock'),
  p(282, 'gardevoir', 'psychic'),
];

export const SHOWCASE_ROW_2 = [
  p(150, 'mewtwo', 'psychic'),
  p(9, 'blastoise', 'water'),
  p(136, 'flareon', 'fire'),
  p(68, 'machamp', 'fighting'),
  p(76, 'golem', 'rock'),
  p(135, 'jolteon', 'electric'),
  p(196, 'espeon', 'psychic'),
  p(197, 'umbreon', 'dark'),
  p(445, 'garchomp', 'dragon'),
  p(448, 'lucario', 'fighting'),
  p(392, 'infernape', 'fire'),
  p(395, 'empoleon', 'water'),
  p(389, 'torterra', 'grass'),
  p(94, 'gengar', 'ghost'),
  p(212, 'scizor', 'bug'),
];
