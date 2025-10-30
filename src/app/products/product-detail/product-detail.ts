import { CommonModule } from '@angular/common';
import { Component, signal, inject, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { catchError, Observable, of, switchMap } from 'rxjs';
import { Product } from '../../models/product';
import { ProductsService } from '../products-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../cart/cart-service';
import { AuthService } from '../../auth/auth-service';
import { NumericDirective } from '../../numeric-directive';
import { PricemaximumDirective } from '../../pricemaximum-directive';
import { ProductStore } from '../../products.store';

@Component({
  selector: 'app-product-detail',
  imports: [
    CommonModule,
    FormsModule,
    NumericDirective,
    PricemaximumDirective

  ],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail {

  product$: Observable<Product> | undefined;
  price: number | undefined;
  currentProductId = signal<number | null>(null);
  protected store = inject(ProductStore);

  currentProduct = computed(() => {
    const productId = this.currentProductId();
    return productId ? this.store.products().find(p => p.id === productId) : null
  })

  constructor(
    private productService: ProductsService,
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService,
    public authService: AuthService
  ) {}

  /*ngOnInit(): void {
    this.product$ = this.route.paramMap.pipe(
      switchMap(params => {
        return this.productService.getProduct(Number(params.get('id')));
      })
    );
  }*/
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const productId = Number(params.get('id'));
      this.currentProductId.set(productId);

      // Cargar productos si el store está vacío
      if (this.store.products().length === 0) {
        this.productService.getProducts().subscribe();
      }
    });
  } 

  showAddedMessage = computed(() => {
    const recentlyAdded = this.cartService.recentlyAdded();
    const currentId = this.currentProductId();
    return recentlyAdded === currentId;
  })

  addToCart(id: number) {
    this.cartService.addProduct(id).subscribe();
  }

  changePrice(product: Product) {
    this.productService.updateProduct(
      product.id,
      this.price!
    ).pipe(
      catchError(error => {
        console.error('Error updating price:', error);
        return of(null);
      })
    ).subscribe(result => {
      if (result !== null) {
        this.router.navigate(['/products']);
      }
    });
  }

  remove(product: Product) {
    this.productService.deleteProduct(product.id).subscribe(() => {
      debugger;
      this.router.navigate(['/products']);
    });
  }

}
