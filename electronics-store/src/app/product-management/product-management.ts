import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagement {

  private productService = inject(ProductService);

  products = signal<Product[]>([]);

  ngOnInit() {

  this.productService.getProducts().subscribe(data => {

    let products = data.products.map(p =>

      this.productService.updatedProducts()
        .find(item => item.id === p.id) || p

    );

    this.products.set(

      products.filter(p =>
        (
          p.category === 'laptops' ||
          p.category === 'smartphones' ||
          p.category === 'tablets' ||
          p.category === 'mobile-accessories'
        )
        &&
        !this.productService.deletedProducts().includes(p.id)
      )

    );

  });

}


  deleteProduct(id: number) {

  if (confirm('Are you sure you want to delete this product?')) {

    this.productService.deleteProduct(id).subscribe(data => {

      this.productService.deletedProducts.update(ids => [
        ...ids,
        id
      ]);

      this.products.update(items =>
        items.filter(p => p.id !== id)
      );

      alert('Product deleted successfully');

    });

  }

}

}

