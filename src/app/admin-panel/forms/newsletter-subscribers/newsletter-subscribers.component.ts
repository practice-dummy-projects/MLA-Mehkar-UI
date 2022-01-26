import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-newsletter-subscribers',
  templateUrl: './newsletter-subscribers.component.html',
  styleUrls: ['./newsletter-subscribers.component.css']
})
export class NewsletterSubscribersComponent implements OnInit {

  constructor(private _snackBar:MatSnackBarComponent, private spinner:NgxSpinnerService, private api:DataServiceService) { }



  user:any=[];
  dataArray:any=[];
  itemsPerPage = 10;
  currentPage = 1;
  totalItems;

  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 400,
      easing: 'ease-in-quad',
      delay: 100,
    });
    this.user = JSON.parse(window.sessionStorage.getItem('user'));
    this.getData();
  }


  pageChange(e){
    this.currentPage = e;
    this.getData();
  }

  getData(){
    this.spinner.show();
    let info:any={};
    info.itemsPerPage = this.itemsPerPage;
    info.currentPage = this.currentPage;
    this.api.getData('/newsletter/getNewsletterSubscribers',info).then((data:any)=>{
      this.dataArray=data.data;
      this.totalItems = data.totalItems;
      this.spinner.hide();
      console.log(this.dataArray);

    },err=>{
      this.spinner.hide();
    })
  }


}
