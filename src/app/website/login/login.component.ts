import { Component, Inject, OnInit } from '@angular/core';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
import { NgxSpinnerService } from 'ngx-spinner';
import {  ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private route:Router,private _snackBar:MatSnackBarComponent, public dialog: MatDialog ,private spinner:NgxSpinnerService,private apiDataService : DataServiceService) { }

  info:any={
    email:'',
    password:''
  }

  user:any=[];
  ngOnInit() {
    this.user=JSON.parse(window.sessionStorage.getItem('user'));
  }

  onClickSubmit(form,obj){
    if(form.invalid){
      this._snackBar.openSnackBar('Invalid details','Close','red-snackbar');
    }else{
      console.log(obj);
      this.spinner.show();
      this.apiDataService.postData('/user/login' , this.info).then((data:any)=>{
        window.sessionStorage.setItem('user',JSON.stringify(data))
        window.sessionStorage.setItem('token',data.token);
        this._snackBar.openSnackBar('Logged in successfully !','Close','green-snackbar');
        // this.route.navigate(['/admin']); 
        console.log(data.data);

        if(data.data.loginType=='admin'){
          this.route.navigate(['/admin']);
      }else if(data.data.loginType=='user'){
          this.route.navigate(['/']);
      }

        this.spinner.hide();
      },err=>{
        this.spinner.hide();
      })
    }
  }

  showHide:boolean=true;

  signup:any={
    firstName:'',
    lastName:'',
    email:'',
    password:'',
    mobileNo:''
  }

  signUp(){
    this.showHide = !this.showHide;
  }

  isverifysend: boolean = false;
  emailchange() {
    this.isverifysend = false;
  }

  register(form,info){
    console.log(this.signup);

    if (form.invalid) {
      this._snackBar.openSnackBar('Invalid details', 'Close', 'red-snackbar');
    // } else if (this.signup.password != this.signup.reenterPassword) {
    //   this._snackBar.openSnackBar('Created password and re-entered password does not matched', 'Close', 'red-snackbar');
    // }else if(this.termcondition==false){
    //     this._snackBar.openSnackBar('Please Agree with Term & Condition','Close','red-snackbar');
    } else {
      this.spinner.show();
      if (this.isverifysend == false) {
        this.apiDataService.postData('/user/sendOTPonEmail', this.signup).then((data: any) => {
          this.spinner.hide();
          this._snackBar.openSnackBar('Email Verification OTP send on mail', 'Close', 'green-snackbar');
          this.verify();
          this.isverifysend = true;
        }, err => {
          this.spinner.hide();
        })
      } else {
        this.verify();
        this.spinner.hide();
      }
    }
  }

  verify() {
    const dialogRef = this.dialog.open(verificationdailogue, {
      width: '500px', autoFocus: false,
      maxHeight: '90vh',
      data: this.signup
    });
    dialogRef.afterClosed().subscribe(result => {
      this.showHide=true;
    });
  }

  
}






@Component({
  selector: 'verification',
  templateUrl: 'verification.html',
  styleUrls: ['./verification.css']
})
export class verificationdailogue implements OnInit{

  userdata: any = {};
  constructor(public dialogRef: MatDialogRef<verificationdailogue>, private _snackBar: MatSnackBarComponent,
    @Inject(MAT_DIALOG_DATA) public data: any, private apiservice: DataServiceService, private router: ActivatedRoute, private route: Router, private spinner: NgxSpinnerService) {
    this.userdata = data;
  }
  email_OTP: any = '';

  ngOnInit(){
    console.log(this.data);
  }
  
  verification() {
    if (this.email_OTP == '') {
      this._snackBar.openSnackBar('Please Enter OTP', 'Close', 'red-snackbar');
    } else {
      this.userdata.email_OTP = this.email_OTP;
      // this.userdata.loginType = 'admin';
      this.spinner.show();
      this.apiservice.postData('/user/verifyOTPandRegister', this.userdata).then((data: any) => {
        this._snackBar.openSnackBar('Register Successfully', 'Close', 'green-snackbar');
        this.dialogRef.close();
        this.spinner.hide();
      }, err => {
        this.spinner.hide();
      })
    }
  }
}