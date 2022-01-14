import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
declare let AOS: any;
@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {

  constructor(private spinner:NgxSpinnerService, private api:DataServiceService) { }

  itemsPerPage = 12;
  currentPage = 1;
  totalItems=8;

  imageArray:any=[
    // {title : 'title 1' , image:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo=" , thumbImage:'https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo='},
    // {title : 'title 1' ,image:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=", thumbImage : 'https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA='},
    // {title : 'title 1' , image:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo=" , thumbImage:'https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo='},
    // {title : 'title 1' ,image:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=", thumbImage : 'https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA='},
    // {title : 'title 1' , image:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo=" , thumbImage:'https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo='},
    // {title : 'title 1' ,image:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=", thumbImage : 'https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA='},
    // {title : 'title 1' , image:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo=" , thumbImage:'https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo='},
    // {title : 'title 1' ,image:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA=", thumbImage : 'https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA='},
  ];


  ngOnInit() {

    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
    // this.getData();
  }

  pageChange(e){
    this.currentPage = e;
    // this.getData();
  }

  // getData(){
  //   this.spinner.show();
  //   let info:any={};
  //   info.perpagedata = this.itemsPerPage;
  //   info.currentPage = this.currentPage;
  //   this.api.getData('/categories/getAllParentCategories',info).then((data:any)=>{
  //     this.imageArray=data.data;
  //     this.totalItems = data.totalItems;
  //     this.imageArray.forEach(element => {
  //       element.categoryImage = this.api.serverBase+'/'+element.categoryImage;
  //     });
  //     this.spinner.hide();
  //     console.log(this.imageArray);

  //   },err=>{
  //     this.spinner.hide();
  //   })
  // }

}
