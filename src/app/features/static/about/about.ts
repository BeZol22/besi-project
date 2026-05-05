import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  constructor() {
    inject(Title).setTitle('Rólunk — Besi');
    inject(Meta).updateTag({
      name: 'description',
      content:
        'A Besi egy magyar tanárkereső platform — a célunk, hogy diák és tanár egyszerűen megtalálja egymást.',
    });
  }
}
