import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';

@Component({
  selector: 'app-detail-news',
  templateUrl: './detail-news.component.html',
  styleUrls: ['./detail-news.component.css']
})
export class DetailNewsComponent implements OnInit {

  constructor(public activatedRoute: ActivatedRoute, private _snackBar: MatSnackBarComponent, private api: DataServiceService, private spinner: NgxSpinnerService) {
    activatedRoute.params.subscribe(params =>{
      console.log(params);
      this.newsArray.push(params);
      // this.user_id = params.userID;
    })
   }

  newsArray:any=[
    //assign this value to router params
    // {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "}
  ]
  ngOnInit() {
  }

}
