import {ChangeDetectionStrategy, Component} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-settings',
  imports: [MatIconModule],
  template: `
    <div class="space-y-6 max-w-4xl">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Settings</h1>
        <p class="text-slate-500">Manage your account settings and preferences.</p>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-200">
          <h2 class="text-lg font-medium text-slate-900">Profile</h2>
          <p class="text-sm text-slate-500 mt-1">This information will be displayed publicly so be careful what you share.</p>
        </div>
        
        <div class="p-6 space-y-6">
          <div class="flex items-center gap-6">
            <img src="https://picsum.photos/seed/avatar/100/100" alt="Avatar" referrerpolicy="no-referrer" class="w-20 h-20 rounded-full object-cover border border-slate-200">
            <div>
              <button class="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                Change avatar
              </button>
              <p class="text-xs text-slate-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label for="firstName" class="block text-sm font-medium text-slate-700">First name</label>
              <input id="firstName" type="text" value="Admin" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
            </div>
            <div class="space-y-2">
              <label for="lastName" class="block text-sm font-medium text-slate-700">Last name</label>
              <input id="lastName" type="text" value="User" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
            </div>
            <div class="space-y-2 md:col-span-2">
              <label for="emailAddress" class="block text-sm font-medium text-slate-700">Email address</label>
              <input id="emailAddress" type="email" value="admin@nexus.com" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
            </div>
          </div>
        </div>
        
        <div class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
            Save changes
          </button>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-200">
          <h2 class="text-lg font-medium text-slate-900">Notifications</h2>
          <p class="text-sm text-slate-500 mt-1">Decide which communications you'd like to receive and how.</p>
        </div>
        
        <div class="p-6 space-y-4">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-sm font-medium text-slate-900">Email notifications</h3>
              <p class="text-sm text-slate-500">Receive emails about your account activity.</p>
            </div>
            <div class="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle1" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer" checked/>
                <label for="toggle1" class="toggle-label block overflow-hidden h-5 rounded-full bg-indigo-600 cursor-pointer"></label>
            </div>
          </div>
          
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-sm font-medium text-slate-900">Marketing emails</h3>
              <p class="text-sm text-slate-500">Receive emails about new products, features, and more.</p>
            </div>
            <div class="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle2" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                <label for="toggle2" class="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer"></label>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .toggle-checkbox:checked {
      right: 0;
      border-color: #4f46e5;
    }
    .toggle-checkbox:checked + .toggle-label {
      background-color: #4f46e5;
    }
    .toggle-checkbox {
      right: 20px;
      border-color: #cbd5e1;
      transition: all 0.3s;
    }
    .toggle-label {
      transition: all 0.3s;
    }
  `]
})
export class SettingsComponent {}
