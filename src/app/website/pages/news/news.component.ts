import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent implements OnInit {

  constructor(private router:Router,public _snackBar:MatSnackBarComponent , private spinner:NgxSpinnerService, private api:DataServiceService) { }

  itemsPerPage = 10;
  currentPage = 1;
  totalItems;

  newsArray:any=[]

  ngOnInit() {

    AOS.init({
      offset: 200,
      duration: 300,
      easing: 'ease-in-quad',
      delay: 100,
    });
    this.getData();
  }

  fb(e) {
    let url = 'www.facebook.com';
    e.preventDefault();
    var facebookWindow = window.open(
      'https://www.facebook.com/sharer/sharer.php?u='+ 'Use Referral code ->' + 1234 + '   to join the newest fantasy sports platform' +  url + '. Earn extra points along with lots of exciting prizes. Don’t delay, join the match today! url',
      'facebook-popup',
      'height=350,width=600'
    );
    if (facebookWindow.focus) {
      facebookWindow.focus();
    }
    return false;
  }

  pageChange(e){
    this.currentPage = e;
    this.getData();
  }

  getData(){
    this.spinner.show();
    let info:any={};
    info.perpagedata = this.itemsPerPage;
    info.currentPage = this.currentPage;
    this.api.getData('/news/getNews',info).then((data:any)=>{
      this.newsArray=data.data;
      this.totalItems = data.totalItems;
      this.newsArray.forEach(element => {
        element.image = this.api.serverBase+'/'+element.image;
      });
      this.spinner.hide();
      console.log(this.newsArray);

    },err=>{
      this.spinner.hide();
    })
  }

  viewNews(d){
    console.log(d);
    this.router.navigate(['/detail-news',d]);
  }

}
