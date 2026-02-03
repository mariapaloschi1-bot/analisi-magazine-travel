import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content-depth',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-[#1F2A44]">Content Depth & Format Analysis</h2>
          <p class="text-sm text-gray-500 mt-1">Non solo di cosa parlano, ma come lo fanno.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div class="text-sm text-gray-500 mb-1">Lunghezza Media (Parole)</div>
            <div class="flex items-end gap-3">
                <span class="text-3xl font-bold text-[#2FA4A9]">1.450</span>
                <span class="text-xs text-green-600 font-medium mb-1">Si Vola (Leader)</span>
            </div>
            <div class="mt-4 text-xs text-gray-400">
                Boscolo avg: ~800 words <br>
                WeRoad avg: ~1.100 words
            </div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div class="text-sm text-gray-500 mb-1">SEO Structure (H2/H3)</div>
            <div class="flex items-end gap-3">
                <span class="text-3xl font-bold text-[#F4A261]">High</span>
                <span class="text-xs text-gray-500 mb-1">WeRoad</span>
            </div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div class="text-sm text-gray-500 mb-1">Format Vincente</div>
            <div class="flex items-end gap-3">
                <span class="text-3xl font-bold text-[#1F2A44]">Liste</span>
            </div>
        </div>
      </div>
    </div>
  `
})
export class ContentDepthComponent {}
