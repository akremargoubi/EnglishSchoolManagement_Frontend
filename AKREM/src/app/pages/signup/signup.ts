// src/app/pages/signup/signup.ts
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnInit {
  fullName = '';
  email = '';
  password = '';
  repeatPassword = '';
  errorMessage = '';
  isLoading = false;

  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.fullName || !this.email || !this.password || !this.repeatPassword) {
      this.errorMessage = 'Please fill in all fields.';
      this.cdr.markForCheck();
      return;
    }

    if (this.password !== this.repeatPassword) {
      this.errorMessage = 'Passwords do not match.';
      this.cdr.markForCheck();
      return;
    }

    this.isLoading = true;
    this.cdr.markForCheck();

    this.auth.register(this.fullName, this.email, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        this.cdr.markForCheck();
        this.router.navigate(['/signin']);
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Registration failed. This email may already be in use.';
        this.cdr.markForCheck();
      }
    });
  }
}
