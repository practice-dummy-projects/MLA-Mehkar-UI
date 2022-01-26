import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(private _snackBar:MatSnackBarComponent, private spinner:NgxSpinnerService, private api:DataServiceService) { }

  dashboardInfo:any=[];


  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
    this.dashboardData();
  }

  dashboardData(){
    this.spinner.show();
    this.api.getData('/user/dashboardData').then((data:any)=>{
      let dd = data.data;
      this.spinner.hide();
      console.log(dd);

      if(dd.userCount<10){
        dd.userCount = '0'+dd.userCount;
      }
      if(dd.newsCount<10){
        dd.newsCount = '0'+dd.newsCount;
      }
      if(dd.galleryCount<10){
        dd.galleryCount = '0'+dd.galleryCount;
      }
      if(dd.newsletterSubscriberCount<10){
        dd.newsletterSubscriberCount = '0'+dd.newsletterSubscriberCount;
      }
      if(dd.complaintsCount<10){
        dd.complaintsCount = '0'+dd.complaintsCount;
      }
      if(dd.unresolvedComplaintsCount<10){
        dd.unresolvedComplaintsCount = '0'+dd.unresolvedComplaintsCount;
      }
      if(dd.resolvedComplaintsCount<10){
        dd.resolvedComplaintsCount = '0'+dd.resolvedComplaintsCount;
      }      

      this.dashboardInfo=[
        {title:'Users',icon:'home', count:dd.userCount, routerLink:"./forms/user-list"},
        {title:'News',icon:'home', count:dd.newsCount, routerLink:"./forms/news-control"},
        {title:'Photos',icon:'home', count:dd.galleryCount, routerLink:"./forms/gallery-control"},
        {title:'Newsletter Subscribers',icon:'home', count:dd.newsletterSubscriberCount ,routerLink:"./forms/newsletter-subscribers"},
        {title:'Total Complaints',icon:'home', count:dd.complaintsCount, routerLink:"./forms/complaints-and-requests"},
        {title:'Pending Complaints',icon:'home', count:dd.unresolvedComplaintsCount},
        {title:'Resolved Complaints',icon:'home', count:dd.resolvedComplaintsCount}
      ];

    },err=>{
      this.spinner.hide();
    })
  }

}
