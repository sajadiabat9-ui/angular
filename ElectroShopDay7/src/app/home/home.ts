import { Component } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  welcome = 'welcome to electroshop';

  description = 'Discover the latest electronic products.';

  products: Product[] = [];

  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts();
  }

  getAvailableCount() {
    return this.products.filter(p => p.isAvailable).length;
  }

  getDiscountedCount() {
    return this.products.filter(p => p.discount > 0).length;
  }

}