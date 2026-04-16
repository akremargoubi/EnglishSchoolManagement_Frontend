// src/app/app.ts
import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs';
import { Header } from './header/header';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],
  template: `
    @if (!isBackoffice) {
      <app-header />
    }
    <router-outlet />
    @if (!isBackoffice) {
      <app-footer />
    }
  `,
  styleUrl: './app.css'
})
export class App implements OnInit {
  isBackoffice = false;

  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    // Set initial state based on current URL
    if (isPlatformBrowser(this.platformId)) {
      this.isBackoffice = window.location.pathname.startsWith('/backoffice');
    }

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.isBackoffice = event.urlAfterRedirects.startsWith('/backoffice');
      });
  }
}