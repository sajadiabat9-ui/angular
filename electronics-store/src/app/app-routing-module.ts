import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Offers } from './offers/offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';

  const routes: Routes = [
  { path: '', component: Products },
  { path: 'products', component: Products },
  { path: 'product-details/:id', component: ProductDetails },

  { path: 'offers', component: Offers },
  { path: 'cart', component: Cart },
   { path: 'checkout', component: Checkout },

  { path: 'order-confirmation', component: OrderConfirmation }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
