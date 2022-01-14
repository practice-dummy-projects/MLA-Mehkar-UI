import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { MatModule } from 'src/app/services/mat.module';
import { Routes, RouterModule } from '@angular/router';
import { AboutUsComponent } from './about-us/about-us.component';
import { NewsComponent } from './news/news.component';
import { AutobiographyComponent } from './autobiography/autobiography.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { GalleryComponent } from './gallery/gallery.component';
import { DetailNewsComponent } from './detail-news/detail-news.component';
import { NgImageSliderModule } from 'ng-image-slider';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'aboutus',
    component: AboutUsComponent
  },
  {
    path: 'autobiography',
    component: AutobiographyComponent
  },
  {
    path: 'contactus',
    component: ContactUsComponent
  },
  {
    path: 'news',
    component: NewsComponent
  },
  {
    path: 'gallery',
    component: GalleryComponent
  },
  {
    path: 'detail-news',
    component: DetailNewsComponent
  }
]

@NgModule({
  declarations: [HomeComponent, AboutUsComponent, NewsComponent, AutobiographyComponent, ContactUsComponent, GalleryComponent, DetailNewsComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatModule,
    NgImageSliderModule
  ]
})
export class PagesModule { }
