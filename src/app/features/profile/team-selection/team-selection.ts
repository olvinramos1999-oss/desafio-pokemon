import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Pokemon } from '../../../core/models/pokemon.model';
import { PageHeader } from '../../../shared/page-header/page-header';
import { ProfileSummary } from '../profile-summary/profile-summary';
import { PokemonService } from '../../../core/services/pokemon';
import { ProfileStore } from '../../../core/services/profile.store';
import { PokemonCard } from '../pokemon-card/pokemon-card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-team-selection',
  imports: [PageHeader, ProfileSummary, PokemonCard],
  templateUrl: './team-selection.html',
  styleUrl: './team-selection.css'
})
export class TeamSelection implements OnInit {
  private pokemonService = inject(PokemonService);
  private store = inject(ProfileStore);
  private router = inject(Router)

  readonly maxTeam = 3;

  pokemons = signal<Pokemon[]>([]);
  status = signal<'loading' | 'ready' | 'error'>('loading');
  search = signal('');
  selected = signal<number[]>(this.store.team());
  saved = signal(false);

  ngOnInit() {
    this.pokemonService.getFirstGeneration().subscribe({
      next: pokemons => {
        this.pokemons.set(pokemons);
        this.status.set('ready');
      },
      error: () => this.status.set('error')
    });
  }

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase().replace('#', '');
    if (!q) return this.pokemons();
    return this.pokemons().filter(p =>
      p.name.includes(q) || String(p.id).padStart(3, '0').includes(q)
    );
  });

  isFull = computed(() => this.selected().length === this.maxTeam);

  isSelected(id: number) {
    return this.selected().includes(id);
  }

  toggle(id: number) {
    this.selected.update(ids =>
      ids.includes(id) ? ids.filter(x => x !== id)
      : ids.length < this.maxTeam ? [...ids, id]
      : ids
    );
    this.saved.set(false);
  }

  save() {
    if (!this.isFull()) return;
    this.store.team.set(this.selected());
    this.saved.set(true);
    this.router.navigate(['/profile/team']);
  }
}