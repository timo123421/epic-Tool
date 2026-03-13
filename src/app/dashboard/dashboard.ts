import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AegisService} from '../aegis.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-dashboard',
  imports: [MatIconModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p class="text-slate-500">Security posture and threat intelligence overview.</p>
        </div>
        <div class="flex items-center gap-3">
          <button class="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 font-medium text-sm transition-colors flex items-center gap-2 shadow-sm">
            <mat-icon class="text-sm">download</mat-icon> Export Report
          </button>
          <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium text-sm transition-colors flex items-center gap-2 shadow-sm">
            <mat-icon class="text-sm">play_arrow</mat-icon> Run Scan
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="border-b border-slate-200">
        <nav class="-mb-px flex space-x-8" aria-label="Tabs">
          <button (click)="activeTab.set('overview')" [class.border-indigo-500]="activeTab() === 'overview'" [class.text-indigo-600]="activeTab() === 'overview'" [class.border-transparent]="activeTab() !== 'overview'" [class.text-slate-500]="activeTab() !== 'overview'" class="whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm hover:text-slate-700 hover:border-slate-300 transition-colors flex items-center gap-2">
            <mat-icon class="text-sm">dashboard</mat-icon> Overview
          </button>
          <button (click)="activeTab.set('threats')" [class.border-indigo-500]="activeTab() === 'threats'" [class.text-indigo-600]="activeTab() === 'threats'" [class.border-transparent]="activeTab() !== 'threats'" [class.text-slate-500]="activeTab() !== 'threats'" class="whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm hover:text-slate-700 hover:border-slate-300 transition-colors flex items-center gap-2">
            <mat-icon class="text-sm">warning</mat-icon> Threat Intelligence
          </button>
          <button (click)="activeTab.set('compliance')" [class.border-indigo-500]="activeTab() === 'compliance'" [class.text-indigo-600]="activeTab() === 'compliance'" [class.border-transparent]="activeTab() !== 'compliance'" [class.text-slate-500]="activeTab() !== 'compliance'" class="whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm hover:text-slate-700 hover:border-slate-300 transition-colors flex items-center gap-2">
            <mat-icon class="text-sm">policy</mat-icon> Compliance
          </button>
          <button (click)="activeTab.set('network')" [class.border-indigo-500]="activeTab() === 'network'" [class.text-indigo-600]="activeTab() === 'network'" [class.border-transparent]="activeTab() !== 'network'" [class.text-slate-500]="activeTab() !== 'network'" class="whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm hover:text-slate-700 hover:border-slate-300 transition-colors flex items-center gap-2">
            <mat-icon class="text-sm">hub</mat-icon> Network Topology
          </button>
        </nav>
      </div>

      @if (activeTab() === 'overview') {
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-medium text-slate-500">Risk Score</h3>
              <mat-icon class="text-rose-500">security</mat-icon>
            </div>
            <p class="text-3xl font-bold text-slate-900 mt-2">{{ aegis.lastAuditResult()?.metrics?.score || 'N/A' }}</p>
            <p class="text-sm text-slate-500 mt-1 flex items-center gap-1">
              Based on latest audit
            </p>
          </div>

          <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-medium text-slate-500">Critical & High</h3>
              <mat-icon class="text-amber-500">bug_report</mat-icon>
            </div>
            <p class="text-3xl font-bold text-slate-900 mt-2">
              {{ (aegis.lastAuditResult()?.metrics?.critical || 0) + (aegis.lastAuditResult()?.metrics?.high || 0) }}
            </p>
            <p class="text-sm text-amber-600 mt-1 flex items-center gap-1">
              <mat-icon class="text-sm">warning</mat-icon>
              Requires attention
            </p>
          </div>

          <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-medium text-slate-500">MITRE Coverage</h3>
              <mat-icon class="text-indigo-500">radar</mat-icon>
            </div>
            <p class="text-3xl font-bold text-slate-900 mt-2">{{ aegis.lastAuditResult()?.metrics?.mitre_coverage || 'N/A' }}</p>
            <p class="text-sm text-slate-500 mt-1 flex items-center gap-1">
              Across all modules
            </p>
          </div>

          <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-medium text-slate-500">SOC2 Status</h3>
              <mat-icon class="text-emerald-500">verified</mat-icon>
            </div>
            <p class="text-3xl font-bold text-slate-900 mt-2">{{ aegis.lastAuditResult()?.metrics?.soc2_status || 'N/A' }}</p>
            <p class="text-sm text-emerald-600 mt-1 flex items-center gap-1">
              <mat-icon class="text-sm">check_circle</mat-icon>
              Compliance
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="p-6 border-b border-slate-200 flex items-center justify-between">
              <h3 class="text-lg font-semibold text-slate-900">Recent Findings</h3>
              <button class="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All</button>
            </div>
            <div class="divide-y divide-slate-100">
              @if (aegis.lastAuditResult()?.findings; as findings) {
                @for (finding of findings; track finding.title) {
                  <div class="p-4 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                    <div class="mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                         [class.bg-rose-100]="finding.severity === 'CRITICAL' || finding.severity === 'HIGH'"
                         [class.text-rose-600]="finding.severity === 'CRITICAL' || finding.severity === 'HIGH'"
                         [class.bg-amber-100]="finding.severity === 'MEDIUM'"
                         [class.text-amber-600]="finding.severity === 'MEDIUM'"
                         [class.bg-blue-100]="finding.severity === 'LOW'"
                         [class.text-blue-600]="finding.severity === 'LOW'">
                      <mat-icon class="text-sm">{{ finding.severity === 'CRITICAL' ? 'error' : 'warning' }}</mat-icon>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center justify-between">
                        <p class="text-sm font-medium text-slate-900 truncate">{{ finding.title }}</p>
                        <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                              [class.bg-rose-100]="finding.severity === 'CRITICAL' || finding.severity === 'HIGH'"
                              [class.text-rose-800]="finding.severity === 'CRITICAL' || finding.severity === 'HIGH'"
                              [class.bg-amber-100]="finding.severity === 'MEDIUM'"
                              [class.text-amber-800]="finding.severity === 'MEDIUM'"
                              [class.bg-blue-100]="finding.severity === 'LOW'"
                              [class.text-blue-800]="finding.severity === 'LOW'">
                          {{ finding.severity }}
                        </span>
                      </div>
                      <p class="text-xs text-slate-500 mt-1 line-clamp-2">{{ finding.explanation }}</p>
                    </div>
                  </div>
                }
              } @else {
                <div class="p-8 text-center text-slate-500">
                  <mat-icon class="mb-2 text-slate-400 text-4xl w-10 h-10">done_all</mat-icon>
                  <p>No findings available. Run an audit to generate data.</p>
                </div>
              }
            </div>
          </div>

          <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="p-6 border-b border-slate-200">
              <h3 class="text-lg font-semibold text-slate-900">System Status</h3>
            </div>
            <div class="p-6 space-y-6">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-medium text-slate-700">SAST Module</span>
                  <span class="text-sm font-medium" [class.text-emerald-600]="aegis.isSastEnabled()" [class.text-slate-500]="!aegis.isSastEnabled()">
                    {{ aegis.isSastEnabled() ? 'Active' : 'Inactive' }}
                  </span>
                </div>
                <div class="w-full bg-slate-100 rounded-full h-2">
                  <div class="bg-emerald-500 h-2 rounded-full transition-all" [style.width]="aegis.isSastEnabled() ? '100%' : '0%'"></div>
                </div>
              </div>
              
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-medium text-slate-700">DAST Module</span>
                  <span class="text-sm font-medium" [class.text-emerald-600]="aegis.isDastEnabled()" [class.text-slate-500]="!aegis.isDastEnabled()">
                    {{ aegis.isDastEnabled() ? 'Active' : 'Inactive' }}
                  </span>
                </div>
                <div class="w-full bg-slate-100 rounded-full h-2">
                  <div class="bg-emerald-500 h-2 rounded-full transition-all" [style.width]="aegis.isDastEnabled() ? '100%' : '0%'"></div>
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-medium text-slate-700">C2 Agent</span>
                  <span class="text-sm font-medium" [class.text-emerald-600]="aegis.isC2Enabled()" [class.text-slate-500]="!aegis.isC2Enabled()">
                    {{ aegis.isC2Enabled() ? 'Active' : 'Inactive' }}
                  </span>
                </div>
                <div class="w-full bg-slate-100 rounded-full h-2">
                  <div class="bg-emerald-500 h-2 rounded-full transition-all" [style.width]="aegis.isC2Enabled() ? '100%' : '0%'"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }

      @if (activeTab() === 'threats') {
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center">
          <mat-icon class="text-slate-400 text-5xl mb-4 w-12 h-12">radar</mat-icon>
          <h3 class="text-lg font-medium text-slate-900">Threat Intelligence Feed</h3>
          <p class="text-slate-500 mt-2 max-w-md mx-auto">Live threat intelligence data will appear here when connected to an external feed provider.</p>
          <button class="mt-6 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium hover:bg-indigo-100 transition-colors">
            Configure Feed
          </button>
        </div>
      }

      @if (activeTab() === 'compliance') {
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center">
          <mat-icon class="text-slate-400 text-5xl mb-4 w-12 h-12">fact_check</mat-icon>
          <h3 class="text-lg font-medium text-slate-900">Compliance Reports</h3>
          <p class="text-slate-500 mt-2 max-w-md mx-auto">View detailed compliance reports for SOC2, HIPAA, and ISO 27001.</p>
          <button class="mt-6 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium hover:bg-indigo-100 transition-colors">
            Generate Report
          </button>
        </div>
      }

      @if (activeTab() === 'network') {
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center">
          <mat-icon class="text-slate-400 text-5xl mb-4 w-12 h-12">device_hub</mat-icon>
          <h3 class="text-lg font-medium text-slate-900">Network Topology</h3>
          <p class="text-slate-500 mt-2 max-w-md mx-auto">Interactive map of your infrastructure and discovered assets.</p>
          <button class="mt-6 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium hover:bg-indigo-100 transition-colors">
            Start Discovery
          </button>
        </div>
      }
    </div>
  `
})
export class DashboardComponent {
  aegis = inject(AegisService);
  activeTab = signal<'overview' | 'threats' | 'compliance' | 'network'>('overview');
}
