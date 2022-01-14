import { Component, OnInit } from '@angular/core';
declare let AOS: any;


@Component({
  selector: 'app-website-header',
  templateUrl: './website-header.component.html',
  styleUrls: ['./website-header.component.css']
})
export class WebsiteHeaderComponent implements OnInit {

  constructor() { }


//    navLinks = document.querySelectorAll('.nav-item');
//  menuToggle = document.getElementById('navbarNav');
//  bsCollapse = new bootstrap.Collapse(this.menuToggle);



// onclick(){
//   this.navLinks.forEach((l) => {
//     l.addEventListener('click', () => { this.bsCollapse.toggle() })
// })
// }


  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
  }

}
