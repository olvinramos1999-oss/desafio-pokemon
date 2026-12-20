import { Component, effect, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { PokemonStats } from '../../../core/models/pokemon.model';
import { PageHeader } from '../../../shared/page-header/page-header';
import { ProfileSummary } from '../profile-summary/profile-summary';
import { PokemonService } from '../../../core/services/pokemon';
import { ProfileStore } from '../../../core/services/profile.store';
import { PokemonStatCard } from '../stat-card/stat-card';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-team-summary',
  imports: [PageHeader, ProfileSummary, RouterLink, PokemonStatCard],
  templateUrl: './team-summary.html',
  styleUrl: './team-summary.css'
})
export class TeamSummary {
  private pokemonService = inject(PokemonService);
  private store = inject(ProfileStore);
  private loading = inject(LoadingService)

  constructor() {
    effect(() => {
      if (!this.team.isLoading()) this.loading.hide();
    });
  }
  
  readonly maxStat = 255;

  readonly statRows: { key: keyof PokemonStats; label: string }[] = [
    { key: 'hp', label: 'HP' },
    { key: 'attack', label: 'Ataque' },
    { key: 'defense', label: 'Defensa' },
    { key: 'special_attack', label: 'Ataque Especial' },
    { key: 'special_defense', label: 'Defensa Especial' },
    { key: 'speed', label: 'Velocidad' }
  ];

  team = rxResource({
    params: () => this.store.team(),
    stream: ({ params: ids }) => this.pokemonService.getTeam(ids)
  });
}