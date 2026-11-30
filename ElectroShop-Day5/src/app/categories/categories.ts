import { Component } from '@angular/core';
import { signal } from '@angular/core';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {


  categories = signal<string[]>([]);

isLoading = signal(true);

ngOnInit() {
  setTimeout(() => {

    this.categories.set([
      'Computers',
      'Accessories',
      'Smartphones',
      'Tablets'
    ]);

    this.isLoading.set(false);

  }, 2000);
}
}
