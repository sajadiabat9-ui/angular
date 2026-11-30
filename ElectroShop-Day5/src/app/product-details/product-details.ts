import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {


  id: string | null = '';

products = [
  {
    id: 1,
    name: 'Laptop',
    price: 650,
    category: 'Computers',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
    isAvailable: true,
    discount: 10
  },
  {
    id: 2,
    name: 'Headphones',
    price: 75,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    isAvailable: true,
    discount: 20
  },
  {
    id: 3,
    name: 'Keyboard',
    price: 45,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    isAvailable: false,
    discount: 0
  }
];

selectedProduct: any;

constructor(private route: ActivatedRoute) {}

ngOnInit() {
  this.id = this.route.snapshot.paramMap.get('id');

  this.selectedProduct = this.products.find(
    product => product.id === Number(this.id)
  );
}
}
