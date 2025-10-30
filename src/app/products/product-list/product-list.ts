import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { Observable, of, switchMap } from 'rxjs';
import { SortPipe } from '../../pipes/sort-pipe';
import { Product } from '../../models/product';
import { ProductsService } from '../products-service';

@Component({
  selector: 'app-product-list',
  imports: [SortPipe, CommonModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {

  products$: Observable<Product[]> | undefined;

  constructor(private route: ActivatedRoute, private productsService: ProductsService) {}

  ngOnInit(): void {
    debugger;
    this.products$ = this.route.data.pipe(
      switchMap(data => of(data['products']))
    );
  }
}

