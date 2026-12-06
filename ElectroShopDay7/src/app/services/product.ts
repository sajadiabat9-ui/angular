import { Injectable } from '@angular/core';
import { Product } from '../product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products: Product[] = [
    {
      id: 1,
      name: 'HP Laptop',
      description: 'Core i5, 8GB RAM',
      price: 500,
      category: 'laptops',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 2,
      name: 'Dell Laptop',
      description: 'Core i7, 16GB RAM',
      price: 800,
      category: 'laptops',
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
      isAvailable: true,
      discount: 0.20
    },
    {
      id: 3,
      name: 'MacBook',
      description: 'Apple M3, 16GB RAM',
      price: 1200,
      category: 'laptops',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
      isAvailable: false,
      discount: 0
    },
    {
      id: 4,
      name: 'iPhone 15',
      description: '128GB storage',
      price: 700,
      category: 'smartphones',
      image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400',
      isAvailable: true,
      discount: 0.15
    },
    {
      id: 5,
      name: 'Samsung Galaxy',
      description: '256GB storage',
      price: 600,
      category: 'smartphones',
      image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 6,
      name: 'Headphones',
      description: 'Wireless Bluetooth headphones',
      price: 75,
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 7,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 45,
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
      isAvailable: false,
      discount: 0
    },
    {
      id: 8,
      name: 'Mouse',
      description: 'Wireless mouse',
      price: 25,
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 9,
      name: 'PlayStation 5',
      description: 'Gaming console',
      price: 450,
      category: 'gaming',
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400',
      isAvailable: true,
      discount: 0.20
    },
    {
      id: 10,
      name: 'Gaming Monitor',
      description: '27 inch, 144Hz',
      price: 250,
      category: 'gaming',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
      isAvailable: true,
      discount: 0.15
    },
    {
      id: 11,
      name: 'Microwave',
      description: 'Digital microwave oven',
      price: 120,
      category: 'home appliances',
      image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp',
      isAvailable: false,
      discount: 0
    },
    {
      id: 12,
      name: 'Air Fryer',
      description: '5 liter air fryer',
      price: 90,
      category: 'home appliances',
      image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/air-fryer/1.webp',
      isAvailable: true,
      discount: 0.10
    }
  ];

  getProducts() {
    return this.products;
  }


getProductById(id: number) {
  return this.products.find(p => p.id === id);
}
}