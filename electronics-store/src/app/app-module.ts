import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Offers } from './offers/offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { Footer } from './footer/footer';
import { FormsModule } from '@angular/forms';
import { ProductManagement } from './product-management/product-management';
import { EditProduct } from './edit-product/edit-product';
@NgModule({
  declarations: [
    App,
    Navbar,
    Products,
    ProductDetails,
    Offers,
    Cart,
    Checkout,
    OrderConfirmation,
    Footer,
    ProductManagement,
    EditProduct,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
