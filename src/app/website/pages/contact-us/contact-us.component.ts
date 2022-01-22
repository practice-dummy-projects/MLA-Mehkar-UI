import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent implements OnInit {

  constructor(private domSanitizer : DomSanitizer,private httpClient:HttpClient ,private router: Router, public _snackBar: MatSnackBarComponent, private spinner: NgxSpinnerService, private api: DataServiceService) { }

  info: any = {
    name: '',
    city: '',
    pin: '',
    description:''
  }

  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
  }


  onClickSubmit(complaintForm, info) {
    console.log(info);
    this.spinner.show();
    if (complaintForm.invalid) {
      this._snackBar.openSnackBar('Enter details!', 'Close', 'red-snackbar');
    } else {
      console.log(this.info);
      this.api.postData('/complaints/addComplaint', info).then((data: any) => {
       console.log(data);
        this._snackBar.openSnackBar('Successfull !', 'Close', 'green-snackbar');
        complaintForm.formDirective.resetForm();
        this.spinner.hide()      
    },err=>{
      this.spinner.hide();
    })

    }
  }

}
