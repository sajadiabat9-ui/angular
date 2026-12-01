
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  route = inject(ActivatedRoute);

  productService = inject(ProductService);

  selectedProduct: Product | undefined;

  ngOnInit() {

    let id = Number(this.route.snapshot.paramMap.get('id'));

    this.selectedProduct = this.productService.getProductById(id);

  }
}
