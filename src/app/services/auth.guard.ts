import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
// import { InformationComponent } from '../alerts/information/information.component';
import { DataServiceService } from './api-data-service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private apiDataService : DataServiceService , private dialog : MatDialog){}

  
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      let user = sessionStorage.getItem('user');
      if(user){
        return true;
      }else{
        // const dialogRef = this.dialog.open(InformationComponent, {
        //   width: '500px',
        //   data: {message : 'You are not logged in ! Please login to continue'}
        // });
        alert('Please login to continue.')
        return false;
      }
  }
  
}
