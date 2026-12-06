import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-offers',
  standalone: false,
  templateUrl: './offers.html',
  styleUrl: './offers.css'
})
export class Offers {

  private productService = inject(ProductService);

  offers = signal<Product[]>([]);

  ngOnInit() {

    this.productService.getProducts().subscribe(data => {

      this.offers.set(
        data.products.filter(p =>
          p.discountPercentage > 0 &&
          (
            p.category === 'laptops' ||
            p.category === 'smartphones' ||
            p.category === 'tablets' ||
            p.category === 'mobile-accessories'
          )
        )
      );

    });

  }

  calculateDiscount(price: number, discount: number): number {
    return price - (price * discount / 100);
  }

}