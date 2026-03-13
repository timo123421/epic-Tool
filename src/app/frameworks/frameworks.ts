import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AegisService} from '../aegis.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-frameworks',
  imports: [MatIconModule],
  template: `
    <div class="space-y-6 max-w-4xl">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Offensive Frameworks</h1>
        <p class="text-slate-500">Manage and arm offensive security tools.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Metasploit -->
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-sm font-semibold text-slate-900">Metasploit</h3>
            <div class="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" [disabled]="!aegis.frameworks().msf" [checked]="aegis.isMsfEnabled()" (change)="aegis.isMsfEnabled.set(!aegis.isMsfEnabled())" id="toggle-msf" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer disabled:opacity-50"/>
                <label for="toggle-msf" class="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer" [class.opacity-50]="!aegis.frameworks().msf"></label>
            </div>
          </div>
          @if (!aegis.frameworks().msf) {
            <button (click)="install('msf')" [disabled]="installingMsf" class="mt-auto w-full py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-medium transition-colors disabled:opacity-50">
              {{ installingMsf ? 'Installing...' : 'Install Metasploit' }}
            </button>
          }
          <div class="text-xs mt-3" [class.text-emerald-600]="aegis.frameworks().msf" [class.text-slate-500]="!aegis.frameworks().msf">
            Status: {{ aegis.frameworks().msf ? 'Installed & Ready' : 'Not Installed' }}
          </div>
        </div>

        <!-- Nuclei -->
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-sm font-semibold text-slate-900">Nuclei</h3>
            <div class="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" [disabled]="!aegis.frameworks().nuclei" [checked]="aegis.isNucleiEnabled()" (change)="aegis.isNucleiEnabled.set(!aegis.isNucleiEnabled())" id="toggle-nuclei" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer disabled:opacity-50"/>
                <label for="toggle-nuclei" class="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer" [class.opacity-50]="!aegis.frameworks().nuclei"></label>
            </div>
          </div>
          @if (!aegis.frameworks().nuclei) {
            <button (click)="install('nuclei')" [disabled]="installingNuclei" class="mt-auto w-full py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-medium transition-colors disabled:opacity-50">
              {{ installingNuclei ? 'Installing...' : 'Install Nuclei' }}
            </button>
          }
          <div class="text-xs mt-3" [class.text-emerald-600]="aegis.frameworks().nuclei" [class.text-slate-500]="!aegis.frameworks().nuclei">
            Status: {{ aegis.frameworks().nuclei ? 'Installed & Ready' : 'Not Installed' }}
          </div>
        </div>

        <!-- SQLMap -->
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-sm font-semibold text-slate-900">SQLMap</h3>
            <div class="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" [disabled]="!aegis.frameworks().sqlmap" [checked]="aegis.isSqlmapEnabled()" (change)="aegis.isSqlmapEnabled.set(!aegis.isSqlmapEnabled())" id="toggle-sqlmap" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer disabled:opacity-50"/>
                <label for="toggle-sqlmap" class="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer" [class.opacity-50]="!aegis.frameworks().sqlmap"></label>
            </div>
          </div>
          @if (!aegis.frameworks().sqlmap) {
            <button (click)="install('sqlmap')" [disabled]="installingSqlmap" class="mt-auto w-full py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-medium transition-colors disabled:opacity-50">
              {{ installingSqlmap ? 'Installing...' : 'Install SQLMap' }}
            </button>
          }
          <div class="text-xs mt-3" [class.text-emerald-600]="aegis.frameworks().sqlmap" [class.text-slate-500]="!aegis.frameworks().sqlmap">
            Status: {{ aegis.frameworks().sqlmap ? 'Installed & Ready' : 'Not Installed' }}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .toggle-checkbox:checked { right: 0; border-color: #4f46e5; }
    .toggle-checkbox:checked + .toggle-label { background-color: #4f46e5; }
    .toggle-checkbox { right: 20px; border-color: #cbd5e1; transition: all 0.3s; }
    .toggle-label { transition: all 0.3s; }
  `]
})
export class FrameworksComponent {
  aegis = inject(AegisService);
  
  installingMsf = false;
  installingNuclei = false;
  installingSqlmap = false;

  async install(id: 'msf' | 'nuclei' | 'sqlmap') {
    if (id === 'msf') this.installingMsf = true;
    if (id === 'nuclei') this.installingNuclei = true;
    if (id === 'sqlmap') this.installingSqlmap = true;
    
    await this.aegis.installFramework(id);
    
    if (id === 'msf') this.installingMsf = false;
    if (id === 'nuclei') this.installingNuclei = false;
    if (id === 'sqlmap') this.installingSqlmap = false;
  }
}
