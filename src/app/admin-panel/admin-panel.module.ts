import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { HeaderComponent } from './header/header.component';
import { SidenavComponent } from './sidenav/sidenav.component';
import { MatModule } from '../services/mat.module';
import { AuthGuard } from '../services/auth.guard';

export const routes : Routes =[
  {
    path:'',
    canActivate:[AuthGuard],
    component:HeaderComponent,

    children: [
        { path : '',component : DashboardComponent },
        { path : 'forms',loadChildren: './forms/forms.module#FormsModule' },
      ]
  },
  {
    path:'sidenav',
    component:SidenavComponent
  },
]

@NgModule({
  declarations: [DashboardComponent,HeaderComponent,SidenavComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatModule
  ]
})
export class AdminPanelModule { }
