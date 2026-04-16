// src/app/pages/parent/parent.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-pink-50 to-orange-50 p-8">
      <div class="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 class="text-3xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent mb-6">
          Parent Portal
        </h1>
        <p class="text-lg text-gray-700 mb-8">Monitor your child's progress and performance.</p>
        <div class="space-y-4">
          <div class="bg-pink-50 p-6 rounded-xl border-l-4 border-pink-500">
            <h3 class="text-xl font-semibold text-pink-900 mb-2">Child Progress</h3>
            <p>View grades and attendance</p>
          </div>
          <div class="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
            <h3 class="text-xl font-semibold text-blue-900 mb-2">Reports</h3>
            <p>Download performance reports</p>
          </div>
          <div class="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-500">
            <h3 class="text-xl font-semibold text-purple-900 mb-2">Communication</h3>
            <p>Message teachers</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class Parent {}
