import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {

  constructor(public dialog: MatDialog, private domSanitizer : DomSanitizer,private httpClient:HttpClient ,private router: Router, public _snackBar: MatSnackBarComponent, private spinner: NgxSpinnerService, private api: DataServiceService) { }

  info:any={
    firstName:'',
    lastName:'',
    email:'',
    mobileNo:'',
    profilePic:'',
    userID:''
  }

  user:any=[];
  imageArray:any=[];
  profilePic;
  @ViewChild('uploader1',{static:false}) image: ElementRef;

  ngOnInit() {
    this.user=JSON.parse(window.sessionStorage.getItem('user'));
    this.getUser();
  }

  getUser(){
    let info:any={};
    info.userID = this.user.data._id;
    this.api.getData('/user/getUser',info).then((data:any)=>{
      window.sessionStorage.setItem('user',JSON.stringify(data));
      console.log(data);
      let user = data.data;
      this.info.firstName = user.firstName;
      this.info.lastName = user.lastName;
      this.info.email = user.email;
      this.info.mobileNo = user.mobileNo;
      this.profilePic = this.api.serverBase+'/'+user.profilePic;
    });
    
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
      this.api.uploadFile('/upload/profilePic', finaldata, params).then((data: any) => {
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
    } else {
      this.spinner.show();
      this.info.profilePic = this.imageArray[0];
      this.info.userID = this.user.data._id;
      console.log(this.info);
      this.api.postData('/user/updateUser', this.info).then((data: any) => {
        this.spinner.hide();
        this._snackBar.openSnackBar('Profile updated successfully !!', 'Close', 'green-snackbar');
        form.formDirective.resetForm();
        this.image.nativeElement.value = "";   
        this.getUser();
      }, err => {
        this.spinner.hide();
      });

    }
  }

}
