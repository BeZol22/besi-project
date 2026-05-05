import { Component, computed, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Icon } from '../../../shared/components/icon/icon';

@Component({
  selector: 'app-register-choice',
  imports: [Icon, RouterLink],
  templateUrl: './register-choice.html',
  styleUrl: './register-choice.scss',
})
export class RegisterChoice {
  private readonly route = inject(ActivatedRoute);

  protected readonly returnToParams = computed(() => {
    const ret = this.route.snapshot.queryParamMap.get('returnTo');
    return ret ? { returnTo: ret } : {};
  });

  constructor() {
    inject(Title).setTitle('Csatlakozz — Besi');
  }
}
