export interface PokemonListItem {
  name: string;  
  url: string;  
}

export interface PokemonListResponse {
  count: number;            
  next: string | null;      
  previous: string | null;  
  results: PokemonListItem[];
}

export interface Pokemon {
  id: number;      
  name: string;    
  image: string;
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  stats: { base_stat: number; stat: { name: string } }[];
  types: { type: { name: string } }[];
}

export interface PokemonDetail extends Pokemon {
  stats: PokemonStats;
  types: string[];
}
export interface PokemonStats {
    hp: number;
    attack: number;
    defense: number;
    special_attack: number;
    special_defense: number;
    speed: number;
}