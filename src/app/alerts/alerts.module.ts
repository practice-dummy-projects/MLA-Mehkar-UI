import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatModule } from '../services/mat.module';
import { LoginAlertComponent } from './login-alert/login-alert.component';
import { MatIconModule, MAT_DIALOG_DATA } from '@angular/material';
import { RouterModule, Routes } from '@angular/router';

export const routes : Routes =[
  // {
  //   path:'information',
  //   component:InformationComponent
  // }
]

@NgModule({
  declarations: [LoginAlertComponent],
  imports: [
    CommonModule,RouterModule.forChild(routes),
    MatModule,
    MatIconModule
  ],
  providers: [
    { provide: MAT_DIALOG_DATA, useValue: {} }
  ],
})
export class AlertsModule { }
