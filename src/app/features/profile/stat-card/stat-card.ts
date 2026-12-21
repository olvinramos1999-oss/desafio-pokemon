import { Component, input } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { PokemonDetail, PokemonStats } from '../../../core/models/pokemon.model';

@Component({
  selector: 'app-stat-card',
  imports: [TitleCasePipe],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css'
})
export class PokemonStatCard {
  pokemon = input.required<PokemonDetail>();

  readonly maxStat = 255;

  readonly statRows: { key: keyof PokemonStats; label: string }[] = [
    { key: 'hp', label: 'HP' },
    { key: 'attack', label: 'Ataque' },
    { key: 'defense', label: 'Defensa' },
    { key: 'special_attack', label: 'Ataque Especial' },
    { key: 'special_defense', label: 'Defensa Especial' },
    { key: 'speed', label: 'Velocidad' }
  ];
}