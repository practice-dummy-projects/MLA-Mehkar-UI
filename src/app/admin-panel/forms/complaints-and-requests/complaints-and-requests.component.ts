import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-complaints-and-requests',
  templateUrl: './complaints-and-requests.component.html',
  styleUrls: ['./complaints-and-requests.component.css']
})
export class ComplaintsAndRequestsComponent implements OnInit {

  constructor(public dialog: MatDialog ,private _snackBar:MatSnackBarComponent, private spinner:NgxSpinnerService, private api:DataServiceService) { }



  user:any=[];
  dataArray:any=[];
  completedDataArray:any=[];
  itemsPerPage = 10;
  currentPage = 1;
  itemsPerPage2 = 10;
  currentPage2 = 1;
  totalItems;
  showHide:boolean=true;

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
    this.getcompletedData();
    this.showHide = !this.showHide;
  }


  pageChange(e){
    this.currentPage = e;
    this.getData();
    this.getcompletedData();
  }

  pageChange2(e){
    this.currentPage2 = e;
    this.getData();
    this.getcompletedData();
  }

  getData(){
    this.spinner.show();
    let info:any={};
    info.itemsPerPage = this.itemsPerPage;
    info.currentPage = this.currentPage;
    this.api.getData('/complaints/getUnresolvedComplaints',info).then((data:any)=>{
      this.dataArray=data.data;
      this.totalItems = data.totalItems;
      this.spinner.hide();
      console.log(this.dataArray);

    },err=>{
      this.spinner.hide();
    })
  }

  getcompletedData(){
    this.spinner.show();
    let info:any={};
    info.itemsPerPage = this.itemsPerPage2;
    info.currentPage = this.currentPage2;
    this.api.getData('/complaints/getResolvedComplaints',info).then((data:any)=>{
      this.completedDataArray=data.data;
      this.totalItems = data.totalItems;
      this.spinner.hide();
      console.log(this.completedDataArray);

    },err=>{
      this.spinner.hide();
    })
  }

  complaintResolved(d){
    const dialogRef = this.dialog.open(remarkdialog , {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if(result!=undefined && result!=false){
        // call API 
        console.log(d);
        d.remark = result;
        this.spinner.show();
        this.api.patchData('/complaints/markAsResolved',d).then((data:any)=>{
          console.log(data);
          this.spinner.hide();
          this.getData();
          this._snackBar.openSnackBar('Marked as Completed !','Close','green-snackbar');
        },err=>{
          this.spinner.hide();
        })
      }else{
        this.getData();
      }
    })

  }
}







@Component({
  selector: 'remark-dialog',
  templateUrl: 'remark-dialog.html',
  styleUrls: ['./remark-dialog.css']
})
export class remarkdialog implements OnInit{

  constructor(public dialogRef: MatDialogRef<remarkdialog>, private _snackBar: MatSnackBarComponent,
    @Inject(MAT_DIALOG_DATA) public data: any, private api: DataServiceService, private router: ActivatedRoute, private route: Router, private spinner: NgxSpinnerService) {

  }
  ngOnInit(){
    console.log(this.data);
  }

  remark;
  info:any={};

  submit(form,info){
    console.log(this.remark);
    if(form.invalid){
      console.log('invalid');
    }else{
      this.dialogRef.close(this.remark);
    }
  }
  
}