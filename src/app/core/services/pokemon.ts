// core/services/pokemon.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { Pokemon, PokemonDetail, PokemonDetailResponse, PokemonListResponse } from '../models/pokemon.model';

const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=100';
const SPRITES_URL =
    'http://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home';

@Injectable({ providedIn: 'root' })
export class PokemonService {
    private http = inject(HttpClient);

    getFirstGeneration() {
        return this.http.get<PokemonListResponse>(API_URL).pipe(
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
        return this.http
            .get<PokemonDetailResponse>(`https://pokeapi.co/api/v2/pokemon/${id}`)
            .pipe(
                map((res): PokemonDetail => {
                    const s = Object.fromEntries(res.stats.map(x => [x.stat.name, x.base_stat]));
                    return {
                        id: res.id,
                        name: res.name,
                        image: `${SPRITES_URL}/${res.id}.png`,
                        types: res.types.map(t => t.type.name),
                        stats: {
                            hp: s['hp'],
                            attack: s['attack'],
                            defense: s['defense'],
                            special_attack: s['special-attack'],
                            special_defense: s['special-defense'],
                            speed: s['speed'],
                        },
                    };
                })
            );
    }

    getTeam(ids: number[]) {
    }
}