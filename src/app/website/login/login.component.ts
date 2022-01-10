import { Component, OnInit } from '@angular/core';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
import { NgxSpinnerService } from 'ngx-spinner';
import {  Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private route:Router,private _snackBar:MatSnackBarComponent,private spinner:NgxSpinnerService,private apiDataService : DataServiceService) { }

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
        this.route.navigate(['/admin']); 
        this.spinner.hide();
      },err=>{
        this.spinner.hide();
      })
    }
  }

  
}
