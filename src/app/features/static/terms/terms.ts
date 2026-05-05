import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms',
  imports: [RouterLink],
  templateUrl: './terms.html',
  styleUrl: './terms.scss',
})
export class Terms {
  protected readonly lastUpdated = '2026-05-01';

  constructor() {
    inject(Title).setTitle('Általános Szerződési Feltételek — Besi');
    inject(Meta).updateTag({
      name: 'description',
      content: 'Besi tanárkereső platform Általános Szerződési Feltételei.',
    });
  }
}
