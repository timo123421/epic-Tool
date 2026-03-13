import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AegisService} from '../aegis.service';
import {Router} from '@angular/router';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-diagnostics',
  imports: [MatIconModule],
  template: `
    <div class="space-y-6 max-w-4xl">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Triage & Diagnostics</h1>
        <p class="text-slate-500">Run audits, generate reports, and access the C2 terminal.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-slate-900">Neural Audit</h3>
          <p class="text-sm text-slate-500">Execute the AI-driven security audit based on the configured modules and frameworks.</p>
          <button (click)="runAudit()" [disabled]="isAuditing()" class="mt-auto w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
            @if (isAuditing()) {
              <mat-icon class="animate-spin">refresh</mat-icon> Executing...
            } @else {
              <mat-icon>play_arrow</mat-icon> Commence Neural Audit
            }
          </button>
        </div>

        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-slate-900">DevSecOps Assets</h3>
          <p class="text-sm text-slate-500">Generate secure infrastructure as code and CI/CD pipelines based on the audit context.</p>
          <button class="mt-auto w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
            <mat-icon>shield</mat-icon> Generate Assets
          </button>
        </div>

        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-slate-900">C2 Terminal</h3>
          <p class="text-sm text-slate-500">Access the tactical command and control interface and view the live network topology.</p>
          <button class="mt-auto w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
            <mat-icon>terminal</mat-icon> Open Terminal
          </button>
        </div>

        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-slate-900">Export Report</h3>
          <p class="text-sm text-slate-500">Download a comprehensive PDF report of the latest audit findings.</p>
          <button [disabled]="!aegis.lastAuditResult()" class="mt-auto w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
            <mat-icon>picture_as_pdf</mat-icon> Export Advanced PDF
          </button>
        </div>
      </div>
    </div>
  `
})
export class DiagnosticsComponent {
  aegis = inject(AegisService);
  router = inject(Router);
  isAuditing = signal(false);

  async runAudit() {
    this.isAuditing.set(true);
    try {
      await this.aegis.commenceNeuralAudit();
      this.router.navigate(['/dashboard']);
    } catch (err) {
      console.error(err);
      alert('Audit failed. Check console for details.');
    } finally {
      this.isAuditing.set(false);
    }
  }
}
