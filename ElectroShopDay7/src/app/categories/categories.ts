import { Component } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories {

  products: Product[] = [];

  categories: string[] = [
    'laptops',
    'smartphones',
    'accessories',
    'gaming',
    'home appliances'
  ];

  selectedCategory = 'laptops';

  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts();
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  getCategoryProducts() {
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  getCategoryCount(category: string) {
    return this.products.filter(p => p.category === category).length;
  }

}