import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { defer, map, Observable, tap } from 'rxjs';
import { Cart } from '../models/cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  cart: Cart | undefined;
  private cartUrl = "https://fakestoreapi.com/carts";
  recentlyAdded = signal<number | null>(null);

  constructor(private http: HttpClient) {}

  addProduct(id: number): Observable<Cart> {
    const cartProduct = { productId: id, quantity: 1 };

    return defer(() =>
      !this.cart
      ? this.http.post<Cart>(this.cartUrl, { products: [cartProduct] })
      : this.http.put<Cart>(`${this.cartUrl}/${this.cart.id}`, {
        products: [
          ...this.cart.products,
          cartProduct
        ]
      })
    ).pipe(
        map(cart => this.cart = cart),
        tap(() => {
          this.recentlyAdded.set(id);
          setTimeout(() => this.recentlyAdded.set(null),3000)
        })
      );

  }

}
