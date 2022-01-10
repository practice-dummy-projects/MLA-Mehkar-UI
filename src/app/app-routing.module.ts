import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from './services/auth.guard';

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
  
  imports: [RouterModule.forRoot(routes, { useHash: true,scrollPositionRestoration: 'top'  })],
  exports: [RouterModule],
  
})
export class AppRoutingModule { }
