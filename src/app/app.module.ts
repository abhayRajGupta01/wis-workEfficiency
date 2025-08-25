import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

// Components
import { AppComponent } from './app.component';
import { WorkplaceEfficiencyComponent } from './components/workplace-efficiency/workplace-efficiency.component';

// Directives
import { ScrollAnimateDirective } from './directive/directives/scroll-animate.directive';

// Services
import { DataService } from './services/data.service';

// Routes
import { routes } from './app.routes';

@NgModule({
  declarations: [
    AppComponent,
    WorkplaceEfficiencyComponent,
    ScrollAnimateDirective
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    DataService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { } 