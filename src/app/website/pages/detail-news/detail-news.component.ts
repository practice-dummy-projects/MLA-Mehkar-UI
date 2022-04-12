import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataServiceService } from 'src/app/services/api-data-service';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';

@Component({
  selector: 'app-detail-news',
  templateUrl: './detail-news.component.html',
  styleUrls: ['./detail-news.component.css']
})
export class DetailNewsComponent implements OnInit {

  constructor(public activatedRoute: ActivatedRoute, private _snackBar: MatSnackBarComponent, private api: DataServiceService, private spinner: NgxSpinnerService, private router:Router) {
    activatedRoute.params.subscribe(params =>{
      console.log(params);
      this.newsArray.push(params);
      let info:any={};
      info._id = params._id;
      this.getData(info);
      // this.user_id = params.userID;
    })
   }

  newsArray:any=[
    //assign this value to router params
    // {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "}
  ]

  comments:any=[
    {comment:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolore esse perspiciatis recusandae voluptatibus quisquam officiis totam optio magni commodi blanditiis.',name:'Mayur'},
    {comment:'test',name:'Mayur'},
    {comment:'test',name:'Mayur'},
    {comment:'test',name:'Mayur'}
  ]

  obj:any={
    comment:''
  }

  user:any=[];
  
  ngOnInit() {
    this.user=JSON.parse(window.sessionStorage.getItem('user'));
    console.log(this.user.data);
  }

  whatsappSharePpost;
  shareOnWhatsapp(d){
    console.log(d);
    console.log(this.router.url);
    // let currentURL = this.router.url;
    let currentURL = 'www.google.com';
    return this.whatsappSharePpost = `https://wa.me/send?text=${d.title}, Click here for more info,  ${currentURL}`;
  }

  submitComment(d){
    if(this.user){
      if(this.obj.comment.length<1){
        this._snackBar.openSnackBar('Comment cannot be blank !','Close','red-snackbar');
      }else{
        this.spinner.show();
        console.log(d);
        let info:any={};
        info.userID = this.user.data._id;
        info.dateOfEntry = new Date();
        info.userName = this.user.data.firstName +' '+ this.user.data.lastName;
        info.comment = this.obj.comment;
        info.newsID = d._id;
        info.profilePic = this.user.data.profilePic;
        console.log(info);
        this.api.postData('/news/addCommentToNews',info).then((data:any)=>{
          console.log(data);
          this.obj.comment='';
          this.spinner.hide();
          this.getData(d);
        },err=>{
          this.spinner.hide();
        })
      }

    }else{
      this._snackBar.openSnackBar('Login to comment !','Close','red-snackbar');
    }

  }

  getData(d){
    this.newsArray=[];
    this.comments=[];
    this.spinner.show();
    this.api.getData('/news/getNewsByID',d).then((data:any)=>{
      console.log(data.data);
      data.data.forEach(element => {
        element.image = this.api.serverBase+'/'+element.image;
      });
      this.newsArray = data.data;
      this.comments = this.newsArray[0].comments;
      this.comments = this.comments.reverse();
      
      this.comments.forEach(element => {
        element.profilePic = this.api.serverBase+'/'+element.profilePic;
      });
      console.log(this.comments);
      this.spinner.hide();
    },err=>{
      this.spinner.hide();
    })
  }

}
