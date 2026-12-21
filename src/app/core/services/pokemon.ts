import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin, map, of } from 'rxjs';
import {
  Pokemon,
  PokemonDetail,
  PokemonDetailResponse,
  PokemonListResponse
} from '../models/pokemon.model';

const API_URL = 'https://pokeapi.co/api/v2/pokemon';
const SPRITES_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home';

const TYPE_LABELS: Record<string, string> = {
  normal: 'Normal', fire: 'Fuego', water: 'Agua', grass: 'Planta',
  electric: 'Eléctrico', ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno',
  ground: 'Tierra', flying: 'Volador', psychic: 'Psíquico', bug: 'Bicho',
  rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón', dark: 'Siniestro',
  steel: 'Acero', fairy: 'Hada'
};

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private http = inject(HttpClient);

  getFirstGeneration() {
    return this.http.get<PokemonListResponse>(`${API_URL}?limit=151`).pipe(
      map(res =>
        res.results.map((p, i): Pokemon => ({
          id: i + 1,
          name: p.name,
          image: `${SPRITES_URL}/${i + 1}.png`
        }))
      )
    );
  }

  getPokemonDetail(id: number) {
    return this.http.get<PokemonDetailResponse>(`${API_URL}/${id}`).pipe(
      map((res): PokemonDetail => {
        const s = Object.fromEntries(res.stats.map(x => [x.stat.name, x.base_stat]));
        return {
          id: res.id,
          name: res.name,
          image: `${SPRITES_URL}/${res.id}.png`,
          types: res.types.map(t => TYPE_LABELS[t.type.name] ?? t.type.name),
          stats: {
            hp: s['hp'],
            attack: s['attack'],
            defense: s['defense'],
            special_attack: s['special-attack'],
            special_defense: s['special-defense'],
            speed: s['speed']
          }
        };
      })
    );
  }

  getTeam(ids: number[]) {
    if (!ids.length) return of([]);
    return forkJoin(ids.map(id => this.getPokemonDetail(id)));
  }
}