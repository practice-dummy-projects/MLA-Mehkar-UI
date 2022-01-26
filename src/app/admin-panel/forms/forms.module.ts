import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestformComponent } from './testform/testform.component';
import { Routes, RouterModule } from '@angular/router';
import { MatModule } from 'src/app/services/mat.module';
import { NewsControlComponent } from './news-control/news-control.component';
import { GalleryControlComponent } from './gallery-control/gallery-control.component';
import { NewsletterSubscribersComponent } from './newsletter-subscribers/newsletter-subscribers.component';
import { UploadPdfComponent } from './upload-pdf/upload-pdf.component';
import { ComplaintsAndRequestsComponent, remarkdialog } from './complaints-and-requests/complaints-and-requests.component';
import { UserListComponent } from './user-list/user-list.component';


console.log('test')
export const routes : Routes =[
  {path:'test',component:TestformComponent},
  {path:'news-control',component:NewsControlComponent},
  {path:'gallery-control',component:GalleryControlComponent},
  {path:'newsletter-subscribers',component:NewsletterSubscribersComponent},
  {path:'upload-pdf',component:UploadPdfComponent},
  {path:'complaints-and-requests',component:ComplaintsAndRequestsComponent},
  {path:'user-list',component:UserListComponent},
];

@NgModule({
  declarations: [TestformComponent, NewsControlComponent, GalleryControlComponent, NewsletterSubscribersComponent, UploadPdfComponent, ComplaintsAndRequestsComponent, remarkdialog, UserListComponent],
  entryComponents: [remarkdialog],
  imports: [
    CommonModule ,
    RouterModule.forChild(routes),
    MatModule
  ]
})
export class FormsModule { }
