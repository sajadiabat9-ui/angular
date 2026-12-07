import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  product = signal<Product | null>(null);

  id: number = 0;

 ngOnInit() {

  this.id = Number(this.route.snapshot.paramMap.get('id'));

  this.productService.getProductById(this.id).subscribe(data => {

    let updated = this.productService.updatedProducts()
      .find(p => p.id === this.id);

    this.product.set({ ...(updated || data) });

  });

}
  updateProduct() {

  let updatedProduct = this.product();

  if (updatedProduct) {

    this.productService.updateProduct(this.id, updatedProduct)
      .subscribe(data => {

        this.product.set(data);

        this.productService.updatedProducts.update(items => [
          ...items.filter(p => p.id !== data.id),
          data
        ]);

        alert('Product updated successfully');

        this.router.navigate(['/product-management']);

      });

  }

}

}