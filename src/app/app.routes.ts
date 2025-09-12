import { Routes } from '@angular/router';
import { WorkplaceEfficiencyComponent } from './components/workplace-efficiency/workplace-efficiency.component';
import { WecFormComponent } from './components/wec-form/wec-form.component';
import { UserReportComponent } from './components/user-report/user-report.component';

export const routes: Routes = [
  { path: '', component: WorkplaceEfficiencyComponent },
  { path: 'assessment', component: WecFormComponent },
  { path: 'user-report', component: UserReportComponent },
  { path: '**', redirectTo: '' }
];
