import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
declare let AOS: any;
@Component({
  selector: 'app-autobiography',
  templateUrl: './autobiography.component.html',
  styleUrls: ['./autobiography.component.css']
})
export class AutobiographyComponent implements OnInit {

  constructor(private httpClient: HttpClient) { }

  biographyData:any=[];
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
    })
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

}
