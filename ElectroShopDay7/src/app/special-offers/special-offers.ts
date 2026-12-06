import { Component } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css'
})
export class SpecialOffers {

  products: Product[] = [];

  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts()
      .filter(p => p.discount > 0);
  }

  getFinalPrice(price: number, discount: number) {
    return price - (price * discount);
  }

}