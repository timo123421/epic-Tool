import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AegisService} from '../aegis.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-modules',
  imports: [MatIconModule],
  template: `
    <div class="space-y-6 max-w-4xl">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Execution Modules</h1>
        <p class="text-slate-500">Configure SAST, DAST, and C2 Agent modules.</p>
      </div>

      <div class="grid grid-cols-1 gap-6">
        <!-- SAST -->
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-900">MODULE A: SAST</h3>
            <div class="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" [checked]="aegis.isSastEnabled()" (change)="aegis.isSastEnabled.set(!aegis.isSastEnabled())" id="toggle-sast" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                <label for="toggle-sast" class="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer"></label>
            </div>
          </div>
          <button (click)="mountDir()" class="w-full py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
            <mat-icon class="text-sm">folder</mat-icon> Mount Local Directory
          </button>
          <div class="text-xs text-slate-500 mt-3">
            Status: {{ aegis.sastFiles().length > 0 ? 'Mounted: ' + aegis.sastFiles().length + ' files extracted.' : 'Unmounted' }}
          </div>
        </div>

        <!-- DAST -->
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-900">MODULE B: DAST</h3>
            <div class="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" [checked]="aegis.isDastEnabled()" (change)="aegis.isDastEnabled.set(!aegis.isDastEnabled())" id="toggle-dast" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                <label for="toggle-dast" class="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer"></label>
            </div>
          </div>
          <input type="file" accept=".xml,.json" (change)="onFileSelected($event)" class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition-colors">
          <div class="text-xs text-slate-500 mt-3">
            Status: {{ aegis.dastData() ? 'Loaded: ' + aegis.dastData()?.name : 'No telemetry loaded' }}
          </div>
        </div>

        <!-- C2 Agent -->
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-900">MODULE C: C2 AGENT</h3>
            <div class="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" [checked]="aegis.isC2Enabled()" (change)="aegis.isC2Enabled.set(!aegis.isC2Enabled())" id="toggle-c2" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                <label for="toggle-c2" class="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer"></label>
            </div>
          </div>
          <div class="space-y-3">
            <input type="text" [value]="aegis.c2Uri()" (input)="updateC2Uri($event)" placeholder="Target C2 Agent URI" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
            <input type="password" [value]="aegis.c2Token()" (input)="updateC2Token($event)" placeholder="Agent Auth Token" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
            <input type="text" [value]="aegis.c2Directives()" (input)="updateC2Directives($event)" placeholder="Custom Nmap Directives (e.g., -sV -p-)" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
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
export class ModulesComponent {
  aegis = inject(AegisService);

  async mountDir() {
    await this.aegis.mountDirectory();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.aegis.handleDastUpload(file);
    }
  }

  updateC2Uri(event: any) { this.aegis.c2Uri.set(event.target.value); }
  updateC2Token(event: any) { this.aegis.c2Token.set(event.target.value); }
  updateC2Directives(event: any) { this.aegis.c2Directives.set(event.target.value); }
}
