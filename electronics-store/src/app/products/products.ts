import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
import { CartService } from '../services/cart';
@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products = signal<Product[]>([]);

  

      ngOnInit() {
  this.productService.getProducts().subscribe(data => {

    this.products.set(
      data.products.filter(product =>
        product.category === 'laptops' ||
        product.category === 'smartphones' ||
        product.category === 'tablets' ||
        product.category === 'mobile-accessories'
      )
    );

  });
}
   //cart
addToCart(product: Product) {
  this.cartService.addToCart(product);
}
}