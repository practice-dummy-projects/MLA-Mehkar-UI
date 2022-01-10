import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestformComponent } from './testform/testform.component';
import { Routes, RouterModule } from '@angular/router';
import { MatModule } from 'src/app/services/mat.module';


console.log('test')
export const routes : Routes =[
  {path:'test',component:TestformComponent}
];

@NgModule({
  declarations: [TestformComponent],
  imports: [
    CommonModule ,
    RouterModule.forChild(routes),
    MatModule
  ]
})
export class FormsModule { }
