import { Component } from '@angular/core';
import { Api } from '../../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-singleproduct',
  imports: [],
  templateUrl: './singleproduct.html',
  styleUrl: './singleproduct.css'
})
export class Singleproduct {

constructor(private api: Api, private route : ActivatedRoute){}
product:any;

ngOnInit() {
  let id = this.route.snapshot.params['id'];
  this.api.getProductsById(id).then((products: any) =>  this.product= products); 

}
}
