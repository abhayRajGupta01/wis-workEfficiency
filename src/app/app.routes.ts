import { Routes } from '@angular/router';
import { WorkplaceEfficiencyComponent } from './components/workplace-efficiency/workplace-efficiency.component';

export const routes: Routes = [
  { path: '', component: WorkplaceEfficiencyComponent },
  { path: '**', redirectTo: '' }
];
