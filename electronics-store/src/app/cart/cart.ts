import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartService = inject(CartService);

  cartItems = this.cartService.cartItems;

  removeFromCart(id: number) {
    this.cartService.removeFromCart(id);
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

}