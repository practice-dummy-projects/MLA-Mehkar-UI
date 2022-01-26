import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;

@Component({
  selector: 'app-gallery-control',
  templateUrl: './gallery-control.component.html',
  styleUrls: ['./gallery-control.component.css']
})
export class GalleryControlComponent implements OnInit {

  constructor(private _snackBar:MatSnackBarComponent, private spinner:NgxSpinnerService, private api:DataServiceService) { }

  obj:any={
    title:'',
    image:'',
    dateOfEntry:''
  }

  user:any=[];
  imageArray:any=[];
  dataArray:any=[];
  showHide:boolean=true;

  itemsPerPage = 12;
  currentPage = 1;
  totalItems;

  @ViewChild('uploader1',{static:false}) image: ElementRef;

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

  viewHide(){
    this.showHide = !this.showHide;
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
    this.api.getData('/gallery/getImages',info).then((data:any)=>{
      this.dataArray=data.data;
      this.totalItems = data.totalItems;
      this.dataArray.forEach(element => {
        element.image = this.api.serverBase+'/'+element.image;
      });
      this.spinner.hide();
      console.log(this.dataArray);

    },err=>{
      this.spinner.hide();
    })
  }

  uploadprofile(event, type) {
    this.imageArray=[];
    console.log(this.user.data._id)
    if (event.target.files.length > 4) {
      this._snackBar.openSnackBar('Error!! Select only 4 files', 'Close', 'red-snackbar');
    } else {
      let finaldata = [];
      console.log(event.target.files);
      for (var i = 0; i < event.target.files.length; i++) {
        if (event.target.files[i].type != "image/jpeg" && event.target.files[i].type != "image/png") {
          this._snackBar.openSnackBar('Error!! Please Select only image .jpg or .png', 'Close', 'red-snackbar');
        } else if (event.target.files[i].size > 4000000) {
          this._snackBar.openSnackBar('Error!! Image size less than 4 Mb', 'Close', 'red-snackbar');
        } else {
          finaldata.push(event.target.files[i]);
        }
      }
      let params: any = {};
      params.name = this.user.data._id;
      params.doctype = type;

      console.log(finaldata);
      console.log(params)
      this.spinner.show();
      this.api.uploadFile('/upload/galleryImages', finaldata, params).then((data: any) => {
        console.log(data);
        data.data.forEach(element => {
          console.log(element);
            this.imageArray.push(element);
            console.log(data)
            });
        this._snackBar.openSnackBar('File Uploaded', 'Close', 'green-snackbar');
        this.spinner.hide();

      }, err => {
        this._snackBar.openSnackBar('Error while insert', 'Close', 'red-snackbar');
        this.spinner.hide();
      })
    }
  }

  onClickSubmit(form, obj) {
    console.log(this.imageArray)
    if (form.invalid) {
      this._snackBar.openSnackBar('Invalid details', 'Close', 'red-snackbar');
    } else if ( (this.imageArray.length <= 0)) {
      this._snackBar.openSnackBar('Please upload  image first', 'Close', 'red-snackbar');
      this.spinner.hide();
    } else {
      this.spinner.show();
      this.obj.image = this.imageArray[0];
      this.obj.dateOfEntry = new Date();
      console.log(this.obj);
      this.api.postData('/gallery/addImage', this.obj).then((data: any) => {
        this.spinner.hide();
        this._snackBar.openSnackBar('Image uploaded successfully !!', 'Close', 'green-snackbar');
        form.formDirective.resetForm();
        this.image.nativeElement.value = "";   
        this.getData();
      }, err => {
        this.spinner.hide();
      });

    }
  }

  delete(d) {
    this.api.deleteData('/gallery/deleteImage', d._id).then((data: any) => {
      console.log(data);
      this._snackBar.openSnackBar('Deleted successfully !!', 'Close', 'green-snackbar');
      this.getData();
    })
  }
  

}
