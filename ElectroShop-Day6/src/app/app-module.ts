import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { AddProduct } from './add-product/add-product';
import { Footer } from './footer/footer';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Navbar, Home, Products, ProductDetails, AddProduct, Footer],
  imports: [BrowserModule, AppRoutingModule,  BrowserModule,
  AppRoutingModule,
  FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
