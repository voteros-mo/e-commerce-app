import { Routes } from '@angular/router';
import { ProductList } from './products/product-list/product-list';
import { productResolver } from './products/product-resolver';
import { ProductDetail } from './products/product-detail/product-detail';
import { Cart } from './cart/cart';
import { ProductCreate } from './products/product-create/product-create';

export const routes: Routes = [
    {
        path: 'products',
        component: ProductList,
        resolve: {
            products: productResolver
        }
    },
    {
        path: 'products/new',
        component: ProductCreate
    },
    {
        path: 'products/:id',
        component: ProductDetail
    },
    {
        path: 'cart',
        component: Cart
    },
    {
        path: 'user',
        loadChildren: () => import("./user/user.routes")
    },
    {
        path: '', redirectTo: 'products', pathMatch: 'full'
    },
    {
        path: '**', redirectTo: 'products'
    }
];
