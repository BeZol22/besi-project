import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  templateUrl: './privacy.html',
  styleUrl: './privacy.scss',
})
export class Privacy {
  protected readonly lastUpdated = '2026-05-01';

  constructor() {
    inject(Title).setTitle('Adatvédelmi tájékoztató — Besi');
    inject(Meta).updateTag({
      name: 'description',
      content:
        'Hogyan kezeljük a Besin a felhasználói adatokat — GDPR szerint.',
    });
  }
}
