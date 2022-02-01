import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, HostListener, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private domSanitizer : DomSanitizer,private httpClient:HttpClient ,private router: Router, public _snackBar: MatSnackBarComponent, private spinner: NgxSpinnerService, private api: DataServiceService) { }

  imageArray: any = [
    // { imgUrl: "../../../../assets/images/slider-images/1.jpg" },
    // { imgUrl: "../../../../assets/images/slider-images/2.jpg" },
    // { imgUrl: "../../../../assets/images/slider-images/3.jpg" },
    // { imgUrl: "../../../../assets/images/slider-images/4.jpg" },
    // { imgUrl: "../../../../assets/images/slider-images/5.jpg" },
    { imgUrl: "../../../../assets/images/slider-images/6.jpg" },
    // { imgUrl: "https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=" },
    // { imgUrl: "https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo=" },
    // { imgUrl: "https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=" },
    // { imgUrl: "https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo=" },
    // { imgUrl: "https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=" },
    // { imgUrl: "https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo=" },
    // { imgUrl: "https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=" },
  ];



  newsArray: any = []
  imageGalleryArray: any = []

  info: any = {
    name: '',
    email: '',
    pin: '',
  }

  itemsPerPage = 3;
  currentPage = 1;
  totalItems;
  premable;
  premableTitle;

  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: 'ease-in-quad',
      delay: 100,
    });

    this.httpClient.get("assets/i18n/biographyPremable.json").subscribe(data =>{
      this.premableTitle = data[0].title;
      this.premable = data[0].premable;
    });

    this.getNewsData();
    this.getGalleryData();

  }

  onClickSubmit(newsletterForm, info) {
    this.spinner.show();
    if (newsletterForm.invalid) {
      this._snackBar.openSnackBar('Enter details!', 'Close', 'red-snackbar');
    } else {
      console.log(this.info);
      this.api.postData('/newsletter/addNewsletter', info).then((data: any) => {
       console.log(data);
       if(data.status=='201'){
        this._snackBar.openSnackBar(data.message, 'Close', 'red-snackbar');
        this.spinner.hide();
       }else{
        this._snackBar.openSnackBar('Subscribed newsletter successfully !', 'Close', 'green-snackbar');
        newsletterForm.formDirective.resetForm();
        this.spinner.hide();
       }
      
    },err=>{
      this.spinner.hide();
    })

    }
  }

  @HostListener("window:scroll", []) onWindowScroll() {
    this.scrollFunction();
  }
  // When the user scrolls down 40px from the top of the document, show the button
  scrollFunction() {
    if (document.body.scrollTop > 40 || document.documentElement.scrollTop > 20) {
      document.getElementById("goToTop").style.display = "block";
    } else {
      document.getElementById("goToTop").style.display = "none";
    }
  }

  // When the user clicks on the button, scroll to the top of the document
  topFunction() {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera

  }


  getNewsData() {
    this.spinner.show();
    let info: any = {};
    info.itemsPerPage = 3;
    info.currentPage = this.currentPage;
    this.api.getData('/news/getNews', info).then((data: any) => {
      this.newsArray = data.data;
      this.totalItems = data.totalItems;
      this.newsArray.forEach(element => {
        element.image = this.api.serverBase + '/' + element.image;
      });
      this.spinner.hide();
      console.log(this.newsArray);

    }, err => {
      this.spinner.hide();
    })
  }


  viewNews(d) {
    console.log(d);
    this.router.navigate(['/detail-news', d]);
  }

  getGalleryData() {
    this.spinner.show();
    let info: any = {};
    info.itemsPerPage = 8;
    info.currentPage = this.currentPage;
    this.api.getData('/gallery/getImages', info).then((data: any) => {
      this.imageGalleryArray = data.data;
      this.totalItems = data.totalItems;
      this.imageGalleryArray.forEach(element => {
        element.image = this.api.serverBase + '/' + element.image;
      });
      this.spinner.hide();
      console.log(this.imageGalleryArray);

    }, err => {
      this.spinner.hide();
    })
  }





}
