import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { LoginAlertComponent } from 'src/app/alerts/login-alert/login-alert.component';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent implements OnInit {

  constructor(public dialog: MatDialog, private domSanitizer : DomSanitizer,private httpClient:HttpClient ,private router: Router, public _snackBar: MatSnackBarComponent, private spinner: NgxSpinnerService, private api: DataServiceService) { }

  info: any = {
    name: '',
    city: '',
    pin: '',
    description:'',
    userID:'',
    email:''
  }

  user:any=[];

  ngOnInit() {
    this.user=JSON.parse(window.sessionStorage.getItem('user'));
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
  }


  onClickSubmit(complaintForm, info) {
    let data=JSON.parse(window.sessionStorage.getItem('user'));
    if(data!='' && data!=undefined && data!=null){
      console.log(info);
      // this.spinner.show();
      if (complaintForm.invalid) {
        this._snackBar.openSnackBar('Enter details!', 'Close', 'red-snackbar');
      } else {
        this.info.userID = data.data._id;
        this.info.email = data.data.email;
        // console.log(data.data._id);
        // return;
        this.api.postData('/complaints/addComplaint', this.info).then((data: any) => {
         console.log(data);
          this._snackBar.openSnackBar('Successfull !', 'Close', 'green-snackbar');
          complaintForm.formDirective.resetForm();
          this.spinner.hide()      
      },err=>{
        this.spinner.hide();
      })
  
      }
    }else{
        const dialogRef = this.dialog.open(LoginAlertComponent, {
          width: '500px'
        });
    
        dialogRef.afterClosed().subscribe(result => {
          console.log(result);
          if(result==true){
            this.router.navigate(['./login']);
          }
        });
    }

  }

}
