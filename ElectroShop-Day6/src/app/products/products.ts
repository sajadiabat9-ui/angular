import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

   productService = inject(ProductService);

  // products: Product[] = this.productService.getProducts();

 // Delete
  deleteProduct(id: number): void {

    this.productService.deleteProduct(id);

    this.productService.getProductsObservable().subscribe(data => {
      this.products = data;
    });
}


//obsreveable
products: Product[] = [];

ngOnInit() {
  this.productService.getProductsObservable().subscribe(data => {
    this.products = data;
  });
}
}
