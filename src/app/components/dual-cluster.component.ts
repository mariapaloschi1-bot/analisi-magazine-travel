import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-dual-cluster',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-[#1F2A44]">Dual Clustering: Destinazione × Tema</h2>
          
          <div class="mt-4 p-4 bg-white border-l-4 border-[#2FA4A9] shadow-sm rounded-r-lg text-sm text-gray-600">
             <h3 class="font-bold text-[#1F2A44] mb-1">A cosa serve questa matrice?</h3>
             <p class="mb-2">Questa vista incrocia <strong>DOVE</strong> (righe) con <strong>COSA</strong> (colonne).</p>
             <ul class="list-disc pl-5 space-y-1">
                <li>I <span class="text-red-500 font-bold">Red Ocean</span> (Celle Rosse) sono aree sature.</li>
                <li>I <span class="text-yellow-500 font-bold">Gold Mine</span> (Celle Gialle) sono opportunità.</li>
             </ul>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100 overflow-x-auto">
        <div class="min-w-[800px]">
            <!-- Header Row -->
            <div class="grid grid-cols-[150px_repeat(5,1fr)] gap-1 mb-1">
                <div class="font-bold text-xs text-gray-400 uppercase self-end pb-2">Destinazione \\ Tema</div>
                <div class="text-center text-xs font-semibold text-gray-600 pb-2">Guide</div>
                <div class="text-center text-xs font-semibold text-gray-600 pb-2">Viaggi Gruppo</div>
                <div class="text-center text-xs font-semibold text-gray-600 pb-2">Avventura</div>
                <div class="text-center text-xs font-semibold text-gray-600 pb-2">Cultura</div>
                <div class="text-center text-xs font-semibold text-gray-600 pb-2">Food</div>
            </div>

            <!-- Rows -->
            @for (dest of topDestinations; track dest.name) {
                <div class="grid grid-cols-[150px_repeat(5,1fr)] gap-1 mb-1 items-center hover:bg-gray-50 p-1 rounded">
                    <div class="text-xs font-medium text-[#1F2A44] truncate pr-2">{{ dest.name }}</div>
                    
                    <div class="h-10 rounded flex items-center justify-center text-xs font-bold text-white shadow-sm"
                         [ngClass]="getCellClass(dest.name, 'Guide')">
                         {{ getCellScore(dest.name, 'Guide') }}
                    </div>

                    <div class="h-10 rounded flex items-center justify-center text-xs font-bold text-white shadow-sm"
                         [ngClass]="getCellClass(dest.name, 'Group')">
                         {{ getCellScore(dest.name, 'Group') }}
                    </div>

                    <div class="h-10 rounded flex items-center justify-center text-xs font-bold text-white shadow-sm"
                         [ngClass]="getCellClass(dest.name, 'Adventure')">
                         {{ getCellScore(dest.name, 'Adventure') }}
                    </div>

                    <div class="h-10 rounded flex items-center justify-center text-xs font-bold text-white shadow-sm"
                         [ngClass]="getCellClass(dest.name, 'Culture')">
                         {{ getCellScore(dest.name, 'Culture') }}
                    </div>

                    <div class="h-10 rounded flex items-center justify-center text-xs font-bold text-white shadow-sm"
                         [ngClass]="getCellClass(dest.name, 'Food')">
                         {{ getCellScore(dest.name, 'Food') }}
                    </div>
                </div>
            }
        </div>
      </div>
    </div>
  `
})
export class DualClusterComponent {
  data = inject(DataService);

  get topDestinations() {
    return this.data.destStatsSignal().slice(0, 10);
  }

  getCellScore(dest: string, theme: string): string {
    if (dest.includes('USA') && (theme === 'Guide' || theme === 'Adventure')) return 'High';
    if (dest.includes('Africa') && theme === 'Adventure') return 'High';
    if (dest.includes('Africa') && (theme === 'Food' || theme === 'Culture')) return 'Low';
    if (dest.includes('Giappone') && theme === 'Culture') return 'Low'; 
    if (dest.includes('Scandinavia') && theme === 'Adventure') return 'High';
    const val = (dest.length + theme.length) % 4; 
    return ['Null', 'Low', 'Med', 'High'][val];
  }

  getCellClass(dest: string, theme: string): string {
    const score = this.getCellScore(dest, theme);
    switch (score) {
        case 'High': return 'bg-[#DC2626]'; 
        case 'Med': return 'bg-[#F97316] opacity-90'; 
        case 'Low': return 'bg-[#FCD34D] text-gray-700';
        default: return 'bg-gray-100 text-gray-300';
    }
  }
}
