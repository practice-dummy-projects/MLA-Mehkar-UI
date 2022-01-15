import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestformComponent } from './testform/testform.component';
import { Routes, RouterModule } from '@angular/router';
import { MatModule } from 'src/app/services/mat.module';
import { NewsControlComponent } from './news-control/news-control.component';
import { GalleryControlComponent } from './gallery-control/gallery-control.component';
import { NewsletterSubscribersComponent } from './newsletter-subscribers/newsletter-subscribers.component';


console.log('test')
export const routes : Routes =[
  {path:'test',component:TestformComponent},
  {path:'news-control',component:NewsControlComponent},
  {path:'gallery-control',component:GalleryControlComponent},
  {path:'newsletter-subscribers',component:NewsletterSubscribersComponent},
];

@NgModule({
  declarations: [TestformComponent, NewsControlComponent, GalleryControlComponent, NewsletterSubscribersComponent],
  imports: [
    CommonModule ,
    RouterModule.forChild(routes),
    MatModule
  ]
})
export class FormsModule { }
