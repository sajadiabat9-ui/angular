import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order';
import { inject } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems = signal<CartItem[]>([]);

  addToCart(product: Product) {

    let item = this.cartItems().find(
      p => p.product.id === product.id
    );

    if (item) {

      this.cartItems.update(items =>
        items.map(p =>
          p.product.id === product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )
      );

    } else {

      this.cartItems.update(items => [
        ...items,
        { product: product, quantity: 1 }
      ]);

    }

  }




  getTotal(): number {

  let total = 0;

  for (let item of this.cartItems()) {
    total += item.product.price * item.quantity;
  }

  return total;
}



removeFromCart(id: number) {
  this.cartItems.update(items =>
    items.filter(p => p.product.id !== id)
  );
}




private http = inject(HttpClient);

private apiUrl = 'https://dummyjson.com/carts/add';

confirmedOrder = signal<(Order & { id: number }) | null>(null);

placeOrder(order: Order): Observable<{ id: number }> {

  return this.http.post<{ id: number }>(this.apiUrl, {
    userId: 1,
    products: order.products
  });

}

clearCart() {
  this.cartItems.set([]);
}
}