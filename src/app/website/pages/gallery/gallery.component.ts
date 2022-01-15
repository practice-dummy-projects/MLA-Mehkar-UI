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

  itemsPerPage = 15;
  currentPage = 1;
  totalItems=8;

  imageArray:any=[];

  ngOnInit() {

    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
    this.getData();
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
    this.api.getData('/gallery/getImages',info).then((data:any)=>{
      this.imageArray=data.data;
      this.totalItems = data.totalItems;
      this.imageArray.forEach(element => {
        element.image = this.api.serverBase+'/'+element.image;
      });
      this.spinner.hide();
      console.log(this.imageArray);

    },err=>{
      this.spinner.hide();
    })
  }

}
