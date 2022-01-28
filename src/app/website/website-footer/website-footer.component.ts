import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
declare let AOS: any;
@Component({
  selector: 'app-website-footer',
  templateUrl: './website-footer.component.html',
  styleUrls: ['./website-footer.component.css']
})
export class WebsiteFooterComponent implements OnInit {

  constructor(private route:Router) { }

  user:any=[];
  isloggedIn:boolean;

  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });

    this.user=JSON.parse(window.sessionStorage.getItem('user'));
    if(this.user){
      this.isloggedIn=true;
    }else{
      this.isloggedIn=false;
    }
  }

  logout(){
    window.sessionStorage.clear();
    this.route.navigate(['/login']);
  }

  editUser(){
    this.route.navigate(['/edit-user']);
  }

}
