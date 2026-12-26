// Типы для Pokemon API

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonListItem {
  name: string;
  url: string;
}

/** Что нужно карточке в списке */
export interface PokemonSummary {
  id: number;
  name: string;
  types: PokemonTypeSlot[];
}

/**
 * Поля PokeAPI, которые показывает сайт. Полный ответ весит сотни килобайт и целиком
 * попадал бы в HTML страницы, поэтому лишнее отбрасывает lib/api/pokeapi.ts.
 */
export interface Pokemon extends PokemonSummary {
  height: number;
  weight: number;
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  moves: PokemonMove[];
}

export interface PokemonTypeSlot {
  type: {
    name: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  stat: {
    name: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
  };
  is_hidden: boolean;
}

export interface PokemonMove {
  move: {
    name: string;
  };
}

// Species и Evolution
export interface PokemonSpecies {
  evolution_chain: {
    url: string;
  } | null;
  flavor_text_entries: FlavorTextEntry[];
  genera: Genus[];
  // Breeding data
  gender_rate: number; // -1 = genderless, 0-8 (female = rate/8 * 100%)
  egg_groups: {
    name: string;
  }[];
  hatch_counter: number;
  capture_rate: number;
}

export interface FlavorTextEntry {
  flavor_text: string;
  language: {
    name: string;
  };
}

export interface Genus {
  genus: string;
  language: {
    name: string;
  };
}

export interface EvolutionChain {
  chain: EvolutionChainLink;
}

export interface EvolutionChainLink {
  species: {
    name: string;
    url: string;
  };
  evolution_details: EvolutionDetail[];
  evolves_to: EvolutionChainLink[];
}

export interface EvolutionDetail {
  min_level: number | null;
  trigger: {
    name: string;
  };
  item: {
    name: string;
  } | null;
  min_happiness: number | null;
}

// Типы покемонов для цветов
export type PokemonTypeName =
  | 'normal'
  | 'fire'
  | 'water'
  | 'grass'
  | 'electric'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy';

// Массив всех типов для итерации
export const POKEMON_TYPES: PokemonTypeName[] = [
  'normal',
  'fire',
  'water',
  'grass',
  'electric',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
];

// Цветовая схема для типов. Цвет текста подобран к фону: контраст не ниже 4,5
export const TYPE_COLORS: Record<PokemonTypeName, string> = {
  normal: 'bg-gray-400 text-neutral-950',
  fire: 'bg-orange-500 text-neutral-950',
  water: 'bg-blue-600 text-white',
  grass: 'bg-green-500 text-neutral-950',
  electric: 'bg-yellow-400 text-neutral-950',
  ice: 'bg-cyan-400 text-neutral-950',
  fighting: 'bg-red-700 text-white',
  poison: 'bg-purple-600 text-white',
  ground: 'bg-amber-600 text-neutral-950',
  flying: 'bg-indigo-400 text-neutral-950',
  psychic: 'bg-pink-600 text-white',
  bug: 'bg-lime-500 text-neutral-950',
  rock: 'bg-stone-500 text-white',
  ghost: 'bg-violet-600 text-white',
  dragon: 'bg-indigo-600 text-white',
  dark: 'bg-gray-800 text-white',
  steel: 'bg-slate-400 text-neutral-950',
  fairy: 'bg-pink-300 text-neutral-950',
};

export const TYPE_COLORS_HEX: Record<PokemonTypeName, string> = {
  normal: '#9ca3af',
  fire: '#f97316',
  water: '#3b82f6',
  grass: '#22c55e',
  electric: '#facc15',
  ice: '#22d3ee',
  fighting: '#b91c1c',
  poison: '#a855f7',
  ground: '#d97706',
  flying: '#818cf8',
  psychic: '#ec4899',
  bug: '#84cc16',
  rock: '#78716c',
  ghost: '#7c3aed',
  dragon: '#4f46e5',
  dark: '#1f2937',
  steel: '#94a3b8',
  fairy: '#f9a8d4',
};

// Более яркие/насыщенные цвета для фона карточек (как на референсе)
export const TYPE_BG_COLORS: Record<PokemonTypeName, string> = {
  normal: 'bg-stone-400 text-neutral-950',
  fire: 'bg-orange-400 text-neutral-950',
  water: 'bg-sky-400 text-neutral-950',
  grass: 'bg-teal-400 text-neutral-950',
  electric: 'bg-amber-300 text-neutral-950',
  ice: 'bg-cyan-300 text-neutral-950',
  fighting: 'bg-red-400 text-neutral-950',
  poison: 'bg-purple-400 text-neutral-950',
  ground: 'bg-amber-500 text-neutral-950',
  flying: 'bg-indigo-300 text-neutral-950',
  psychic: 'bg-pink-400 text-neutral-950',
  bug: 'bg-lime-400 text-neutral-950',
  rock: 'bg-stone-500 text-white',
  ghost: 'bg-violet-600 text-white',
  dragon: 'bg-indigo-600 text-white',
  dark: 'bg-gray-600 text-white',
  steel: 'bg-slate-400 text-neutral-950',
  fairy: 'bg-pink-300 text-neutral-950',
};
