import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-faq',
  imports: [RouterLink],
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {
  constructor() {
    inject(Title).setTitle('Gyakori kérdések — Besi');
    inject(Meta).updateTag({
      name: 'description',
      content:
        'Válaszok a leggyakoribb kérdésekre a Besi tanárkereső platformról.',
    });
  }
}
