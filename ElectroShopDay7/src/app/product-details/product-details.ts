import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  product: Product | undefined;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {
    let id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = this.productService.getProductById(id);
  }

  getFinalPrice(price: number, discount: number) {
    return price - (price * discount);
  }

}