import { Component, HostListener, OnInit } from '@angular/core';
import { MatSnackBarComponent } from 'src/app/sharecomponent/mat-snack-bar/mat-snack-bar.component';
declare let AOS: any;
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor( public _snackBar:MatSnackBarComponent) { }

  imageArray:any=[
    {imgUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {imgUrl:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA="},
    {imgUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {imgUrl:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA="},
    {imgUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {imgUrl:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA="},
    {imgUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {imgUrl:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA="},
  ];


  newsArray:any=[
    //get only 3 records from backend
    {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "},
    {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "},
    {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "},
  ]

  imageGalleryArray:any=[
    //get only 8 records from backend
    {title:'title', imageUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {title:'title', imageUrl:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA="},
    {title:'title', imageUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {title:'title', imageUrl:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA="},
    {title:'title', imageUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {title:'title', imageUrl:"https://media.istockphoto.com/photos/army-colorized-photos-house-of-representatives-washington-dc-picture-id1314780220?b=1&k=20&m=1314780220&s=170667a&w=0&h=K9fpMg23rH7DrSYXgTfFgtMc0fYYR3kvpw0iwPfgxsA="},    {title:'title', imageUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
    {title:'title', imageUrl:"https://media.istockphoto.com/photos/political-speech-picture-id622974056?b=1&k=20&m=622974056&s=170667a&w=0&h=LlhQ64SOnmPbg6YNg9NeWXWIY6QsUQzqLhR2vfy7YHo="},
  ]

  info:any={
    name:'',
    email:'',
    pin:''
  }

  ngOnInit() {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: 'ease-in-quad',
      delay: 100,
    });

  }

  onClickSubmit(newsletterForm,info){
    if(newsletterForm.invalid){
      this._snackBar.openSnackBar('Enter details!','Close','red-snackbar');
    }else{
      console.log(this.info);
      this._snackBar.openSnackBar('Subscribed newsletter successfully !','Close','green-snackbar');
      newsletterForm.formDirective.resetForm();
    }

  }

  @HostListener("window:scroll", []) onWindowScroll() {
    this.scrollFunction();
  }
  // When the user scrolls down 40px from the top of the document, show the button
scrollFunction() {
    if (document.body.scrollTop > 40 || document.documentElement.scrollTop > 20) {
        document.getElementById("goToTop").style.display = "block";
    } else {
        document.getElementById("goToTop").style.display = "none";
    }
}

// When the user clicks on the button, scroll to the top of the document
topFunction() {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    
} 



}
