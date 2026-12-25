import type {
  Pokemon,
  PokemonListResponse,
  PokemonSpecies,
  PokemonSummary,
  EvolutionChain,
  EvolutionChainLink,
  PokemonTypeName,
} from '@/lib/types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Ответ от API /type/{type}
 */
interface TypeResponse {
  pokemon: Array<{
    pokemon: {
      name: string;
      url: string;
    };
    slot: number;
  }>;
}

/**
 * Получить список покемонов с пагинацией
 */
export async function getPokemonList(
  limit: number = 20,
  offset: number = 0
): Promise<PokemonListResponse> {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch pokemon list');
  }

  return response.json();
}

/**
 * Получить данные покемона по ID или имени
 */
export async function getPokemon(idOrName: string | number): Promise<Pokemon> {
  const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`);

  if (!response.ok) {
    // cause tells a Pokemon that does not exist from a failure of the API
    throw new Error(`Failed to fetch pokemon: ${idOrName}`, { cause: response.status });
  }

  const data: Pokemon = await response.json();

  return {
    id: data.id,
    name: data.name,
    height: data.height,
    weight: data.weight,
    types: data.types.map(({ type }) => ({ type: { name: type.name } })),
    stats: data.stats.map(({ base_stat, stat }) => ({ base_stat, stat: { name: stat.name } })),
    abilities: data.abilities.map(({ ability, is_hidden }) => ({
      ability: { name: ability.name },
      is_hidden,
    })),
    moves: data.moves.map(({ move }) => ({ move: { name: move.name } })),
  };
}

/**
 * Получить имя и типы покемона: больше карточке в списке не нужно
 */
export async function getPokemonSummary(idOrName: string | number): Promise<PokemonSummary> {
  const { id, name, types } = await getPokemon(idOrName);
  return { id, name, types };
}

/**
 * Получить список покемонов по типу
 * Возвращает список имен покемонов данного типа, отсортированный по ID
 */
export async function getPokemonByType(type: PokemonTypeName): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/type/${type}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon by type: ${type}`);
  }

  const data: TypeResponse = await response.json();

  // Извлекаем имена и сортируем по ID покемона
  const pokemonList = data.pokemon
    .map((entry) => {
      const id = extractPokemonIdFromUrl(entry.pokemon.url);
      return { name: entry.pokemon.name, id };
    })
    // Фильтруем только оригинальных покемонов (ID <= 1025, исключаем формы)
    .filter((p) => p.id <= 1025)
    .sort((a, b) => a.id - b.id)
    .map((p) => p.name);

  return pokemonList;
}

/**
 * Извлечь ID покемона из URL pokemon endpoint
 */
export function extractPokemonIdFromUrl(url: string): number {
  const match = url.match(/pokemon\/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

/**
 * Получить данные о виде покемона (для эволюции и описания)
 */
export async function getPokemonSpecies(
  idOrName: string | number
): Promise<PokemonSpecies> {
  const response = await fetch(`${BASE_URL}/pokemon-species/${idOrName}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon species: ${idOrName}`);
  }

  const data: PokemonSpecies = await response.json();
  // Сайт на английском, показываем первое описание и первую категорию
  const text = data.flavor_text_entries.find((entry) => entry.language.name === 'en');
  const genus = data.genera.find((entry) => entry.language.name === 'en');

  return {
    evolution_chain: data.evolution_chain && { url: data.evolution_chain.url },
    flavor_text_entries: text ? [{ flavor_text: text.flavor_text, language: { name: 'en' } }] : [],
    genera: genus ? [{ genus: genus.genus, language: { name: 'en' } }] : [],
    gender_rate: data.gender_rate,
    egg_groups: data.egg_groups.map(({ name }) => ({ name })),
    hatch_counter: data.hatch_counter,
    capture_rate: data.capture_rate,
  };
}

/**
 * Получить имена всех видов по порядку номеров
 */
export async function getSpeciesNames(limit: number): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/pokemon-species?limit=${limit}`);

  if (!response.ok) {
    throw new Error('Failed to fetch pokemon species list');
  }

  const data: PokemonListResponse = await response.json();
  return data.results.map((item) => item.name);
}

/**
 * Получить цепочку эволюции по ID
 */
export async function getEvolutionChain(id: number): Promise<EvolutionChain> {
  const response = await fetch(`${BASE_URL}/evolution-chain/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch evolution chain: ${id}`);
  }

  const data: EvolutionChain = await response.json();
  return { chain: pickLink(data.chain) };
}

/** Из условий эволюции сайт показывает только первое */
function pickLink(link: EvolutionChainLink): EvolutionChainLink {
  return {
    species: { name: link.species.name, url: link.species.url },
    evolution_details: link.evolution_details
      .slice(0, 1)
      .map(({ min_level, trigger, item, min_happiness }) => ({
        min_level,
        trigger: { name: trigger.name },
        item: item && { name: item.name },
        min_happiness,
      })),
    evolves_to: link.evolves_to.map(pickLink),
  };
}

/**
 * Извлечь ID из URL цепочки эволюции
 */
export function extractEvolutionChainId(url: string): number {
  const match = url.match(/evolution-chain\/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

/**
 * Извлечь ID покемона из URL
 */
export function extractPokemonId(url: string): number {
  const match = url.match(/pokemon-species\/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

/**
 * Получить URL изображения покемона
 */
export function getPokemonImageUrl(id: number, variant: 'default' | 'artwork' | 'dream' | 'home' = 'artwork'): string {
  switch (variant) {
    case 'artwork':
      return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    case 'dream':
      return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`;
    case 'home':
      return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`;
    default:
      return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }
}

/**
 * Форматировать имя покемона (первая буква заглавная)
 */
export function formatPokemonName(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');
}

/**
 * Форматировать номер покемона (#001, #025, #150)
 */
export function formatPokemonId(id: number): string {
  return `#${id.toString().padStart(3, '0')}`;
}

/**
 * Конвертировать дециметры в метры
 */
export function formatHeight(decimeters: number): string {
  return `${(decimeters / 10).toFixed(1)} m`;
}

/**
 * Конвертировать гектограммы в килограммы
 */
export function formatWeight(hectograms: number): string {
  return `${(hectograms / 10).toFixed(1)} kg`;
}

/**
 * Получить описание покемона на английском
 */
export function getEnglishFlavorText(species: PokemonSpecies): string {
  const entry = species.flavor_text_entries.find(
    (e) => e.language.name === 'en'
  );
  return entry?.flavor_text.replace(/\f|\n/g, ' ') || 'No description available.';
}

/**
 * Получить категорию покемона на английском
 */
export function getEnglishGenus(species: PokemonSpecies): string {
  const genus = species.genera.find((g) => g.language.name === 'en');
  return genus?.genus || 'Unknown';
}

/**
 * Форматировать соотношение полов
 * gender_rate: -1 = genderless, 0 = 100% male, 8 = 100% female
 */
export function formatGenderRate(genderRate: number): { male: number; female: number } | null {
  if (genderRate === -1) return null; // genderless
  const female = (genderRate / 8) * 100;
  return { male: 100 - female, female };
}

/**
 * Форматировать группы яиц
 */
export function formatEggGroups(eggGroups: { name: string }[]): string {
  return eggGroups.map((g) => formatPokemonName(g.name)).join(', ');
}

/**
 * Конвертировать высоту в футы и дюймы (американский формат)
 */
export function formatHeightImperial(decimeters: number): string {
  const inches = decimeters * 3.937;
  const feet = Math.floor(inches / 12);
  const remainingInches = (inches % 12).toFixed(1);
  return `${feet}'${remainingInches}"`;
}

/**
 * Конвертировать вес в фунты (американский формат)
 */
export function formatWeightImperial(hectograms: number): string {
  const lbs = hectograms * 0.220462;
  return `${lbs.toFixed(1)} lbs`;
}
