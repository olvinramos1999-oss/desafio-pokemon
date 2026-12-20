import { Component, inject, signal} from '@angular/core';
import { Router } from '@angular/router';
import { ProfileForm } from '../profile-form/profile-form';
import { ProfileImage } from '../profile-image/profile-image';
import { ProfileStore } from '../../../core/services/profile.store';
import { ProfileData } from '../../../core/models/profile.module';
import { PageHeader } from '../../../shared/page-header/page-header';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  imports: [ProfileForm, ProfileImage, PageHeader],
  selector: 'app-profile-setup',
  styleUrl: './profile-setup.css',
  templateUrl: './profile-setup.html',
})
export class ProfileSetup {
  private store = inject(ProfileStore);
  private router = inject(Router);
  private loading = inject(LoadingService)

  image = signal<File | null>(null);

  onSubmit(data: ProfileData) {
    this.store.setProfile(data);
    this.loading.show('Cargando...');
    this.router.navigate(['/profile/team']);
  }


}
