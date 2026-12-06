import { Component, inject, signal } from '@angular/core';
import { CartService } from '../services/cart';
import { Router } from '@angular/router';
import { Order } from '../models/order';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  cartService = inject(CartService);
  router = inject(Router);

  customerName = '';
  email = '';
  phone = '';
  address = '';

  submitting = signal(false);
  error = signal('');

  submitOrder() {

    if (this.cartService.cartItems().length === 0 ||
        this.submitting()) {
      return;
    }

    let order: Order = {

      customerName: this.customerName,
      email: this.email,
      phone: this.phone,
      address: this.address,

      totalPrice: this.cartService.getTotal(),

      products: this.cartService.cartItems().map(item => ({
        id: item.product.id,
        quantity: item.quantity
      }))

    };

    this.submitting.set(true);
    this.error.set('');

    this.cartService.placeOrder(order).subscribe({

      next: data => {

        this.cartService.confirmedOrder.set({
          ...order,
          id: data.id
        });

        this.cartService.clearCart();

        this.router.navigate(['/order-confirmation']);

      },

      error: () => {
        this.error.set('Failed to submit order. Try again.');
        this.submitting.set(false);
      }

    });

  }

}