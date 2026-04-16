// src/app/pages/settings/user-settings.ts
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { UserService, UserResponseDto } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-user-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-settings.html'
})
export class UserSettings implements OnInit {
  user: UserResponseDto | null = null;

  fullName = '';
  email = '';
  avatarPreview: string | null = null;
  avatarFile: File | null = null;

  securityAlertsEnabled = true;
  twoFactorEnabled = false;

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  private userService = inject(UserService);
  private auth = inject(AuthService);
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  private readonly apiUrl = 'http://localhost:1999/api';

  ngOnInit(): void {
    this.loadCurrentUser();
    const storedAlerts = localStorage.getItem('security_alerts_enabled');
    if (storedAlerts !== null) {
      this.securityAlertsEnabled = storedAlerts === 'true';
    }
  }

  private loadCurrentUser(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.http.get<UserResponseDto>(`${this.apiUrl}/users/me`).subscribe({
      next: (user) => {
        this.user = user;
        this.email = user.email;
        this.fullName = (user.firstName || '') + (user.lastName ? ' ' + user.lastName : '');
        this.avatarPreview = user.avatarUrl || null;
        this.twoFactorEnabled = user.twoFactorEnabled;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Failed to load profile.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  onAvatarChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }
    this.avatarFile = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.avatarPreview = reader.result as string;
      this.cdr.markForCheck();
    };
    reader.readAsDataURL(this.avatarFile);
  }

  saveProfile(): void {
    if (!this.user) return;

    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;
    this.cdr.markForCheck();

    const [firstName, ...rest] = this.fullName.trim().split(' ');
    const lastName = rest.join(' ') || undefined;

    const payload = {
      cin: this.user.cin ?? undefined,
      email: this.email,
      firstName: firstName || undefined,
      lastName: lastName,
      phoneNumber: this.user.phoneNumber ?? undefined,
      address: this.user.address ?? undefined,
      status: this.user.status ?? undefined
    };

    this.userService.updateUser(this.user.id, payload).subscribe({
      next: (updated) => {
        this.user = updated;
        this.isLoading = false;
        this.successMessage = 'Profile updated successfully.';
        this.cdr.markForCheck();
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Failed to update profile.';
        this.cdr.markForCheck();
      }
    });

    if (this.avatarFile) {
      const formData = new FormData();
      formData.append('file', this.avatarFile);
      this.http
        .post<UserResponseDto>(`${this.apiUrl}/users/me/avatar`, formData)
        .subscribe({
          next: (updated) => {
            this.user = updated;
            this.avatarPreview = updated.avatarUrl;
            this.cdr.markForCheck();
          },
          error: () => {
            this.errorMessage = 'Failed to upload avatar.';
            this.cdr.markForCheck();
          }
        });
    }
  }

  saveSecurity(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.markForCheck();

    localStorage.setItem(
      'security_alerts_enabled',
      this.securityAlertsEnabled ? 'true' : 'false'
    );

    if (this.twoFactorEnabled) {
      this.auth.enableTwoFactor().subscribe({
        next: () => {
          this.successMessage = '2FA enabled and security preferences saved.';
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.errorMessage =
            err?.error?.message || 'Failed to enable 2FA.';
          this.twoFactorEnabled = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.auth.disableTwoFactor().subscribe({
        next: () => {
          this.successMessage = '2FA disabled and security preferences saved.';
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.errorMessage =
            err?.error?.message || 'Failed to disable 2FA.';
          this.twoFactorEnabled = true;
          this.cdr.markForCheck();
        }
      });
    }
  }
}
