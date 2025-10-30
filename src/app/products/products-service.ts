import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable, of, tap } from 'rxjs';
import { ProductStore } from '../products.store';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  
  private products: Product[] = []
  private productsUrl = 'https://fakestoreapi.com/products';
  private store = inject(ProductStore)

  constructor(private http: HttpClient) {}

  /* getProducts(limit?: number): Observable<Product[]> {
    if (this.products.length === 0) {
      const options = new HttpParams().set('limit', limit || 10);
      return this.http.get<Product[]>(this.productsUrl, { params: options }).pipe(
        map(products => {
          this.products = products;
          return this.products;
        })
      )
    }
    return of(this.products);
  } */
  getProducts(limit?: number): Observable<Product[]> {
    // Si ya hay productos en el store, devolverlos
    if (this.store.products().length > 0) {
      return of(this.store.products());
    }

    // Cargar productos desde API
    this.store.setLoading(true);
    const options = new HttpParams().set('limit', limit || 10);

    return this.http.get<Product[]>(this.productsUrl, { params: options })
      .pipe(
        tap(products => this.store.setProducts(products)) // El interceptor maneja errores automáticamente
      );
  }
  /*getProduct(id: number): Observable<Product> {
    const product = this.products.find(p => p.id === id);
    return of(product!);
  }*/

  getProduct(id: number): Observable<Product> {
    // Buscar producto en el store
    const product = this.store.products().find(p => p.id === id);
    return of(product!);
  }

  /*addProduct(newProduct: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(this.productsUrl, newProduct).pipe(
      map(product => {
        this.products.push(product);
        return product;
      })
    );
  }*/
  addProduct(newProduct: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(this.productsUrl, newProduct).pipe(
      tap(product => this.store.addProduct(product)) // Actualizar store
    );
  }

  /*updateProduct(id: number, price: number): Observable<Product> {
    return this.http.patch<Product>(`${this.productsUrl}/${id}`, {
      price
    }).pipe(
      map(product => {
        const index = this.products.findIndex(p => p.id === id);
        this.products[index].price = price;
        return product;
      })
    );
  }*/
  updateProduct(id: number, price: number): Observable<Product> {
    return this.http.patch<Product>(`${this.productsUrl}/${id}`, { price })
      .pipe(
        tap(product => this.store.updateProduct(id, { price })) // Actualizar store
      );
  }

  /*deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.productsUrl}/${id}`).pipe(
      tap(() => {
        const index = this.products.findIndex(p => p.id === id);
        this.products.splice(index, 1);
      })
    );
  }*/
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.productsUrl}/${id}`).pipe(
      tap(() => this.store.removeProduct(id)) // Actualizar store
    );
  }

}
