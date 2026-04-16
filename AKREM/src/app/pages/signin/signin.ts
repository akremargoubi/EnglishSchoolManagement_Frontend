// src/app/pages/signin/signin.ts
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService, AuthFlowResponse } from '../../core/services/auth.service';

@Component({
  standalone: true,
  selector: 'app-signin',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './signin.html',
  styleUrl: './signin.css'
})
export class Signin implements OnInit {
  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  showEmailVerificationHint = false;
  showAccountStatusHint = false;
  showTwoFactorPanel = false;

  twoFactorCode = '';
  maskedEmail: string | null = null;
  accountStatus: string | null = null;

  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      this.redirectByRole();
    }
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.showEmailVerificationHint = false;
    this.showAccountStatusHint = false;
    this.showTwoFactorPanel = false;

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter both email and password.';
      this.cdr.markForCheck();
      return;
    }

    this.isLoading = true;
    this.cdr.markForCheck();

    this.auth.login(this.email, this.password).subscribe({
      next: (res: AuthFlowResponse) => {
        this.isLoading = false;
        this.handleAuthFlowResponse(res);
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage =
          err?.error?.message || 'Invalid email or password.';
        this.cdr.markForCheck();
      }
    });
  }

  submitTwoFactor(): void {
    if (!this.twoFactorCode || this.twoFactorCode.length !== 6) {
      this.errorMessage = 'Please enter the 6-digit code.';
      this.cdr.markForCheck();
      return;
    }

    this.errorMessage = '';
    this.isLoading = true;
    this.cdr.markForCheck();

    this.auth.verifyTwoFactor(this.email, this.twoFactorCode).subscribe({
      next: (res: AuthFlowResponse) => {
        this.isLoading = false;
        if (res.accessToken) {
          this.redirectByRole();
        } else {
          this.errorMessage = '2FA verification failed.';
        }
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage =
          err?.error?.message || 'Invalid or expired 2FA code.';
        this.cdr.markForCheck();
      }
    });
  }

  private handleAuthFlowResponse(res: AuthFlowResponse): void {
    this.maskedEmail = res.maskedEmail;
    this.accountStatus = res.accountStatus;

    if (res.accessToken) {
      this.redirectByRole();
      return;
    }

    if (!res.emailVerified) {
      this.showEmailVerificationHint = true;
      return;
    }

    if (res.accountStatus && res.accountStatus !== 'ACTIVE') {
      this.showAccountStatusHint = true;
      return;
    }

    if (res.twoFactorRequired) {
      this.showTwoFactorPanel = true;
      return;
    }

    this.errorMessage = 'Unable to complete login. Please try again.';
  }

  private redirectByRole(): void {
    const role = this.auth.getRole();
    const roleRoutes: Record<string, string> = {
      ADMIN: '/admin',
      TUTOR: '/backoffice',
      STUDENT: '/student',
      PARENT: '/parent'
    };
    const target = role ? roleRoutes[role] || '/' : '/';
    this.router.navigate([target]);
  }

  resendVerification(): void {
    if (!this.email) return;
    this.errorMessage = '';
    this.cdr.markForCheck();
    this.auth.sendEmailVerification(this.email).subscribe({
      next: () => {},
      error: () => {
        this.errorMessage = 'Failed to send verification email.';
        this.cdr.markForCheck();
      }
    });
  }
}
