import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-autobiography',
  templateUrl: './autobiography.component.html',
  styleUrls: ['./autobiography.component.css']
})
export class AutobiographyComponent implements OnInit {

  constructor(private httpClient: HttpClient, private _snackBar:MatSnackBarComponent, private spinner:NgxSpinnerService, private api:DataServiceService) { }

  biographyData:any=[];
  biographyPDF:any=[];
  premable;
  premableTitle;
  arrayLength;

  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });

    this.httpClient.get("assets/i18n/biography.json").subscribe(data =>{
      this.biographyData = data;
      console.log(this.biographyData.length);
      this.arrayLength = this.biographyData.length;
    });

    this.httpClient.get("assets/i18n/biographyPremable.json").subscribe(data =>{
      this.premable = data[0].premable;
      this.premableTitle = data[0].title;
    });

    this.getBiographyPDF();
  }

  step;
  showHideNextBtn:boolean=true;

  setStep(index: number) {
    console.log(index);
    this.step = index;
    if((index+1) === this.arrayLength){
      this.showHideNextBtn = false;
    }else{
      this.showHideNextBtn = true;
    }
  }

  nextStep() {
    this.step++;
  }

  prevStep() {
    this.step--;
  }

  getBiographyPDF(){
    this.spinner.show();
    this.api.getData('/pdf/getBiographyPDF').then((data:any)=>{
      let biographydata =data.data;
      biographydata.forEach(element => {
        element.pdf = this.api.serverBase+'/'+element.pdf;
      });
      this.spinner.hide();
      this.biographyPDF = biographydata[0].pdf;

    },err=>{
      this.spinner.hide();
    })
  }

}
