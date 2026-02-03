import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';

interface GapOpportunity {
  cluster: string;
  type: 'Destinazione' | 'Tema';
  boscoloShare: number;
  competitorAvg: number;
  gapType: 'Assente' | 'Debole' | 'Superficiale';
  priority: 'ALTA' | 'MEDIA';
}

@Component({
  selector: 'app-gap-analysis',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="bg-[#1F2A44] text-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold">GAP Analysis Prioritizzata</h2>
        <p class="text-gray-300 text-sm mt-2">Focus: Boscolo. Dove stiamo perdendo traffico e autorità rispetto a WeRoad e Si Vola?</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="space-y-4">
            @for (opp of opportunities; track opp.cluster) {
                <div class="bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center border-l-4 border-l-transparent hover:border-l-[#F4A261] transition-all">
                    <div>
                        <div class="flex items-center gap-2 mb-1">
                            <span class="text-xs font-bold px-2 py-0.5 rounded"
                                [ngClass]="opp.type === 'Destinazione' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'">
                                {{ opp.type }}
                            </span>
                            <span class="text-xs font-bold px-2 py-0.5 rounded bg-red-100 text-red-800" *ngIf="opp.priority === 'ALTA'">
                                PRIORITÀ ALTA
                            </span>
                        </div>
                        <h3 class="font-bold text-[#1F2A44] text-lg">{{ opp.cluster }}</h3>
                        <p class="text-xs text-gray-500 mt-1">
                            Presidio Boscolo: <span class="font-bold">{{ opp.boscoloShare }}%</span> vs Competitor: <span class="font-bold">{{ opp.competitorAvg }}%</span>
                        </p>
                    </div>
                    <div class="text-right">
                        <div class="text-sm font-semibold text-gray-600">{{ opp.gapType }}</div>
                    </div>
                </div>
            }
        </div>

        <div class="space-y-6">
            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 class="font-bold text-[#1F2A44] mb-4 border-b pb-2">Cosa "Rubare" (Best Practices)</h3>
                <ul class="space-y-3 text-sm text-gray-600">
                    <li class="flex items-start gap-2">
                        <span class="text-green-500 font-bold">✓</span>
                        <span><strong>Titoli "Listicle":</strong> Aumentare drasticamente l'uso di "10 cose da vedere".</span>
                    </li>
                    <li class="flex items-start gap-2">
                        <span class="text-green-500 font-bold">✓</span>
                        <span><strong>Focus Africa Sub-Sahariana:</strong> Si Vola presidia pesantemente (67 art). Boscolo (0).</span>
                    </li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  `
})
export class GapAnalysisComponent {
  data = inject(DataService);
  opportunities: GapOpportunity[] = [];

  constructor() {
    this.calculateGaps();
  }

  calculateGaps() {
    const dests = this.data.destStatsSignal();
    const themes = this.data.themeStatsSignal();

    dests.forEach(d => {
        const totalComp = d.weroad + d.sivola;
        const compAvgShare = Math.round(((totalComp / 2) / d.total) * 100); 
        const boscoloShare = Math.round((d.boscolo / d.total) * 100);

        if (d.boscolo === 0 && d.total > 20) {
            this.opportunities.push({
                cluster: d.name,
                type: 'Destinazione',
                boscoloShare: 0,
                competitorAvg: compAvgShare,
                gapType: 'Assente',
                priority: 'ALTA'
            });
        } else if (boscoloShare < 10 && d.total > 50) {
             this.opportunities.push({
                cluster: d.name,
                type: 'Destinazione',
                boscoloShare: boscoloShare,
                competitorAvg: compAvgShare,
                gapType: 'Debole',
                priority: 'MEDIA'
            });
        }
    });

    themes.forEach(t => {
        const boscoloShare = Math.round((t.boscolo / t.total) * 100);
        if (t.name === 'Avventura & Outdoor' || t.name === 'Viaggi di Gruppo') {
             this.opportunities.push({
                cluster: t.name,
                type: 'Tema',
                boscoloShare: boscoloShare,
                competitorAvg: 45,
                gapType: 'Debole',
                priority: 'ALTA'
            });
        }
    });
  }
}
