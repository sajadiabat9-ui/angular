import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'Core i5, 8GB RAM',
      price: 650,
      category: 'Computers',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      isAvailable: true,
      discount: 10
    },
    {
      id: 2,
      name: 'Smartphone',
      description: '128GB Storage',
      price: 450,
      category: 'Phones',
     image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      isAvailable: true,
      discount: 5
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless Bluetooth',
      price: 75,
      category: 'Accessories',
     image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      isAvailable: false,
      discount: 0
    },
    {
      id: 4,
      name: 'Keyboard',
      description: 'Mechanical Keyboard',
      price: 45,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
      isAvailable: true,
      discount: 15
    },
    {
      id: 5,
      name: 'Mouse',
      description: 'Wireless Mouse',
      price: 25,
      category: 'Accessories',
     image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 6,
      name: 'Monitor',
      description: '27 Inch Full HD',
      price: 200,
      category: 'Computers',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
      isAvailable: false,
      discount: 10
    },
    {
      id: 7,
      name: 'Tablet',
      description: '10 Inch Display',
      price: 300,
      category: 'Tablets',
     image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
      isAvailable: true,
      discount: 20
    },
    {
      id: 8,
      name: 'Smartwatch',
      description: 'Fitness Tracking',
      price: 120,
      category: 'Wearables',
     image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      isAvailable: false,
      discount: 0
    }
  ];

// products
 getProducts(): Product[] {
  return this.products;
}


// details

getProductById(id: number): Product | undefined {
  return this.products.find(p => p.id === id);
}




addProduct(product: Product): void {
  this.products.push(product);
}



updateProduct(id: number, updatedProduct: Product): void {
  let index = this.products.findIndex(p => p.id === id);

  if (index !== -1) {
    this.products[index] = updatedProduct;
  }
}


deleteProduct(id: number): void {
  this.products = this.products.filter(p => p.id !== id);
}


//observeable
getProductsObservable(): Observable<Product[]> {
  return of(this.products);
}

//count 
getProductCount(): Observable<number> {
  return of(this.products.length);
}

//available products
getAvailableProductCount(): Observable<number> {
  return of(this.products.filter(p => p.isAvailable).length);
}
}


