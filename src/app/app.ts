import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CookieBanner } from './shared/components/cookie-banner/cookie-banner';
import { ToastContainer } from './shared/components/toast-container/toast-container';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CookieBanner, ToastContainer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
