import { Component, inject, signal} from '@angular/core';
import { Router } from '@angular/router';
import { ProfileForm } from '../profile-form/profile-form';
import { ProfileImage } from '../profile-image/profile-image';
import { ProfileStore } from '../../../core/services/profile.store';
import { ProfileData } from '../modules/profile.module';
import { PageHeader } from '../../../shared/page-header/page-header';
import { Card } from '../../../shared/card/card';

@Component({
  imports: [ProfileForm, ProfileImage, PageHeader],
  selector: 'app-profile-setup',
  styleUrl: './profile-setup.css',
  templateUrl: './profile-setup.html',
})
export class ProfileSetup {
  private store = inject(ProfileStore);
  private router = inject(Router);

  image = signal<File | null>(null);

  onSubmit(data: ProfileData) {
    this.store.profile.set(data);
    this.store.setPhoto(this.image());
    this.router.navigate(['/profile/team']);
}
}
