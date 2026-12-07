import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Offers } from './offers/offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { ProductManagement } from './product-management/product-management';
import { EditProduct } from './edit-product/edit-product';
  const routes: Routes = [
  { path: '', component: Products },
  { path: 'products', component: Products },
  { path: 'product-details/:id', component: ProductDetails },

  { path: 'offers', component: Offers },
  { path: 'cart', component: Cart },
   { path: 'checkout', component: Checkout },

  { path: 'order-confirmation', component: OrderConfirmation },
  { path: 'product-management', component: ProductManagement },

{ path: 'edit-product/:id', component: EditProduct }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
