import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import {  signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

private apiUrl = 'https://dummyjson.com/products';

  getProducts(): Observable<{ products: Product[] }> {
  return this.http.get<{ products: Product[] }>(
    `${this.apiUrl}?limit=0`
  );
}



  getProductsByCategory(category: string): Observable<{ products: Product[] }> {
  return this.http.get<{ products: Product[] }>(
    `${this.apiUrl}/category/${category}`
  );
}

getProductById(id: number): Observable<Product> {
  return this.http.get<Product>(`${this.apiUrl}/${id}`);
}


updateProduct(id: number, product: Product): Observable<Product> {

  return this.http.put<Product>(
    this.apiUrl + '/' + id,
    product
  );

}

deleteProduct(id: number): Observable<Product> {

  return this.http.delete<Product>(
    this.apiUrl + '/' + id
  );

}
updatedProducts = signal<Product[]>([]);

deletedProducts = signal<number[]>([]);
}
