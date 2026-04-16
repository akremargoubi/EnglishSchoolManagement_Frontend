// src/app/pages/backoffice/backoffice-layout.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-backoffice-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './backoffice-layout.html'
})
export class BackofficeLayout {}
