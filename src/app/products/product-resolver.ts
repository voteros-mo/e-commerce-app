import { ResolveFn } from '@angular/router';
import { Product } from '../models/product';
import { inject } from '@angular/core';
import { ProductsService } from './products-service';
import { ProductStore } from '../products.store';

export const productResolver: ResolveFn<Product[]> = (route, state) => {

  const productService = inject(ProductsService);
  const store = inject(ProductStore);
  const limit = Number(route.queryParamMap.get('limit'));

  return productService.getProducts(limit);

};
