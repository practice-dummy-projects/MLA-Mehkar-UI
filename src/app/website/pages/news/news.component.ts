import { Component, OnInit } from '@angular/core';
declare let AOS: any;
@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent implements OnInit {

  constructor() { }

  itemsPerPage = 12;
  currentPage = 1;
  totalItems=8;

  newsArray:any=[
    //get all records from backend
    {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "},
    {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "},
    {date:'1 June 2020',title:'news title', imgUrl:'../../../../assets/images/img1.jfif' , news:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quo consequatur pariatur molestiae aut, deserunt asperiores debitis quaerat amet rerum accusamus voluptatibus veritatis soluta. Maiores nisi culpa similique. Aliquid, dolore aspernatur nostrum enim ratione earum laborum maiores omnis officiis error dicta tempore expedita optio, quia praesentium inventore pariatur reiciendis quasi!Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eligendi temporibus dolores iste assumenda numquam laborum aliquid harum atque error, animi rerum? Fugiat adipisci iste sit unde aut eius repellendus hic modi qui? Cum debitis possimus nihil iste tempora ratione corrupti, provident est, laudantium, doloremque neque! Doloremque maxime illo corrupti. ipsum dolor sit amet consectetur, adipisicing elit. Sit neque pariatur corporis numquam tempora odio beatae maxime optio, praesentium sunt error architecto distinctio quos perferendis? Iusto omnis culpa odio laudantium, enim praesentium iure laboriosam est porro doloremque maxime. Nisi veritatis rem ipsum. Excepturi nobis itaque sapiente rem obcaecati qui? Dic "},
  ]

  ngOnInit() {

    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-quad',
      delay: 100,
    });
    // this.getData();
  }

  pageChange(e){
    this.currentPage = e;
    // this.getData();
  }

  // getData(){
  //   this.spinner.show();
  //   let info:any={};
  //   info.perpagedata = this.itemsPerPage;
  //   info.currentPage = this.currentPage;
  //   this.api.getData('/categories/getAllParentCategories',info).then((data:any)=>{
  //     this.imageArray=data.data;
  //     this.totalItems = data.totalItems;
  //     this.imageArray.forEach(element => {
  //       element.categoryImage = this.api.serverBase+'/'+element.categoryImage;
  //     });
  //     this.spinner.hide();
  //     console.log(this.imageArray);

  //   },err=>{
  //     this.spinner.hide();
  //   })
  // }

}
