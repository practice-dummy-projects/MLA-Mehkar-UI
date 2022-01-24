import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginAlertComponent } from './alerts/login-alert/login-alert.component';
import { AuthGuard } from './services/auth.guard';
import { MatModule } from './services/mat.module';

const routes: Routes = [
  {
    path:'', 
    loadChildren : './website/website.module#WebsiteModule'
  },
  {
    path:'admin' ,
    canActivate:[AuthGuard] ,
    loadChildren:'./admin-panel/admin-panel.module#AdminPanelModule'
  }
 
];
@NgModule({
  
  imports: [MatModule,RouterModule.forRoot(routes, { useHash: true,scrollPositionRestoration: 'top'  })],
  exports: [RouterModule],
  declarations: [LoginAlertComponent],
  entryComponents: [LoginAlertComponent]
  
})
export class AppRoutingModule { }
