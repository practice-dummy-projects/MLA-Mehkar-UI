import { Component, OnInit } from '@angular/core';
declare let AOS: any;
@Component({
  selector: 'app-autobiography',
  templateUrl: './autobiography.component.html',
  styleUrls: ['./autobiography.component.css']
})
export class AutobiographyComponent implements OnInit {

  constructor() { }

  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
  }

}
