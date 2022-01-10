import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor() { }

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

  ngOnInit() {
  }

}
