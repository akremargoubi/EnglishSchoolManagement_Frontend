// src/app/app.routes.ts
import { Routes } from '@angular/router';

import { Content } from './content/content';
import { Signin } from './pages/signin/signin';
import { Signup } from './pages/signup/signup';

//import { Backoffice } from './pages/backoffice/backoffice';

import { AdminLayout } from './pages/admin/admin-layout';
import { AdminDashboard } from './pages/admin/admin-dashboard';
import { AdminUsers } from './pages/admin/admin-users';
import { AdminSettings } from './pages/admin/admin-settings';

import { StudentLayout } from './pages/student/student-layout';
import { StudentDashboard } from './pages/student/student-dashboard';


import { ParentLayout } from './pages/parent/parent-layout';
import { ParentDashboard } from './pages/parent/parent-dashboard';


import { BackofficeLayout } from './pages/backoffice/backoffice-layout';
import { BackofficeDashboard } from './pages/backoffice/backoffice-dashboard';

import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { ResetPassword } from './pages/reset-password/reset-password';
import { VerifyEmail } from './pages/verify-email/verify-email';
import { UserSettings } from './pages/settings/user-settings';

import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', component: Content },
  { path: 'signin', component: Signin },
  { path: 'signup', component: Signup },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'reset-password', component: ResetPassword },
  { path: 'verify-email', component: VerifyEmail },

  // Shared settings route for any logged-in user
  {
    path: 'settings',
    component: UserSettings,
    canActivate: [authGuard]
  },

  // Admin area (unchanged)
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard, roleGuard],
    data: { allowedRoles: ['ADMIN'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboard },
      { path: 'users', component: AdminUsers },
      { path: 'settings', component: AdminSettings }
    ]
  },

  // Tutor backoffice (unchanged)
  {
  path: 'backoffice',
  component: BackofficeLayout,
  canActivate: [authGuard, roleGuard],
  data: { allowedRoles: ['TUTOR'] },
  children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: BackofficeDashboard }
  ]
},

  // Student area (existing simple page)
  {
  path: 'student',
  component: StudentLayout,
  canActivate: [authGuard, roleGuard],
  data: { allowedRoles: ['STUDENT'] },
  children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: StudentDashboard }
  ]
},

  // Parent area – new layout with dashboard child
  {
    path: 'parent',
    component: ParentLayout,
    canActivate: [authGuard, roleGuard],
    data: { allowedRoles: ['PARENT'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: ParentDashboard }
    ]
  },

  { path: '**', redirectTo: '' }
];
