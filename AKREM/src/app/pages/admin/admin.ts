// src/app/pages/admin/admin.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-100 p-8">
      <div class="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
        <p class="text-lg text-gray-700 mb-4">Welcome Admin! This is your admin panel.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-blue-50 p-6 rounded-lg">
            <h3 class="text-xl font-semibold mb-2">Manage Users</h3>
            <p class="text-blue-700">View and edit all users</p>
          </div>
          <div class="bg-green-50 p-6 rounded-lg">
            <h3 class="text-xl font-semibold mb-2">System Settings</h3>
            <p class="text-green-700">Configure app settings</p>
          </div>
          <div class="bg-purple-50 p-6 rounded-lg">
            <h3 class="text-xl font-semibold mb-2">Reports</h3>
            <p class="text-purple-700">Generate analytics</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./admin.css'] // Add Tailwind or custom CSS
})
export class Admin {}
