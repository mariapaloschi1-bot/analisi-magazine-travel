import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ideas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-[#1F2A44]">Idee da Rubare (Competitor Benchmark)</h2>
          <p class="text-sm text-gray-500 mt-1">Articoli top-performing di WeRoad e SiVola rimodulati per il target Boscolo.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6">
        <!-- Idea 1: Lapponia -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            <div class="w-full md:w-1/2 p-6 border-r border-gray-100 bg-gray-50">
                <span class="text-[10px] font-bold tracking-wider text-[#F4A261] uppercase mb-2 block">Cosa fa WeRoad</span>
                <h3 class="font-bold text-gray-800 text-lg mb-1">"Lapponia selvaggia: a caccia dell'aurora tra i ghiacci"</h3>
                <p class="text-xs text-gray-500 mb-3">Focus su adrenalina, freddo estremo e spirito di adattamento.</p>
            </div>
            <div class="w-full md:w-1/2 p-6 relative">
                 <div class="absolute top-0 right-0 bg-[#2FA4A9] text-white text-[10px] font-bold px-3 py-1 rounded-bl">PROPOSTA BOSCOLO</div>
                 <span class="text-[10px] font-bold tracking-wider text-[#1F2A44] uppercase mb-2 block">Come lo facciamo noi</span>
                 <h3 class="font-bold text-[#1F2A44] text-lg mb-1">"Aurora Boreale in Lapponia: i lodge di vetro più esclusivi"</h3>
                 <p class="text-sm text-gray-600 mt-2">
                    <strong>Perché funziona:</strong> Manteniamo il topic (Aurora) che ha alto volume di ricerca, ma spostiamo l'intento dall'"avventura scomoda" al "comfort esclusivo".
                 </p>
            </div>
        </div>

        <!-- Idea 2: Spagna -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            <div class="w-full md:w-1/2 p-6 border-r border-gray-100 bg-gray-50">
                <span class="text-[10px] font-bold tracking-wider text-[#2FA4A9] uppercase mb-2 block">Cosa fa Si Vola</span>
                <h3 class="font-bold text-gray-800 text-lg mb-1">"7 mete imperdibili in Spagna per giovani under 30"</h3>
                <p class="text-xs text-gray-500 mb-3">Targetizzazione demografica precisa. Listicle veloce e fruibile.</p>
            </div>
            <div class="w-full md:w-1/2 p-6 relative">
                 <div class="absolute top-0 right-0 bg-[#2FA4A9] text-white text-[10px] font-bold px-3 py-1 rounded-bl">PROPOSTA BOSCOLO</div>
                 <span class="text-[10px] font-bold tracking-wider text-[#1F2A44] uppercase mb-2 block">Come lo facciamo noi</span>
                 <h3 class="font-bold text-[#1F2A44] text-lg mb-1">"Spagna Insolita: 7 città d'arte oltre Barcellona e Madrid"</h3>
                 <p class="text-sm text-gray-600 mt-2">
                    <strong>Perché funziona:</strong> Usiamo lo stesso format "Listicle" (7 mete) che piace all'algoritmo di Google, ma puntiamo sull'arte.
                 </p>
            </div>
        </div>
      </div>
    </div>
  `
})
export class IdeasComponent {}
