import { Component, computed, input, output } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Pokemon } from '../../../core/models/pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  imports: [TitleCasePipe],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css'
})
export class PokemonCard {
  pokemon = input.required<Pokemon>();
  selected = input(false);
  disabled = input(false);
  toggle = output<void>();

  number = computed(() => '#' + String(this.pokemon().id).padStart(3, '0'));
}