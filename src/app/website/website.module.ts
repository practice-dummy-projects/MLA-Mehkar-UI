import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent, verificationdailogue } from './login/login.component';
import { WebsiteHeaderComponent } from './website-header/website-header.component';
import { WebsiteFooterComponent } from './website-footer/website-footer.component';
import { FrameComponent } from './frame/frame.component';
import { MatModule } from '../services/mat.module';


  export const routes: Routes = [
    {
      path: '',
      component: FrameComponent,
      children: [
        { path: '', loadChildren: './pages/pages.module#PagesModule' },
      ]
    },
    {
      path:'login',
      component:LoginComponent
    }
  ]


@NgModule({
  declarations: [ LoginComponent, WebsiteHeaderComponent, WebsiteFooterComponent, FrameComponent, verificationdailogue],
  entryComponents: [verificationdailogue],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatModule
  ]
})
export class WebsiteModule { }
