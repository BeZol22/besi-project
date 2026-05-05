import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {
  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    title.setTitle('Hamarosan — Besi');
    meta.updateTag({ name: 'robots', content: 'noindex' });
  }
}
