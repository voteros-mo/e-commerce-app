import { patchState, signalStore, withComputed, withMethods, withState } from "@ngrx/signals";
import { Product } from "./models/product";
import { computed } from "@angular/core";


interface ProductsState {
    products: Product[];
    loading: boolean;
    error: string | null;
}

const initialState: ProductsState = {
    products: [],
    loading: false,
    error: null
}

// creación del almacén con Signals
export const ProductStore = signalStore(
    {
        providedIn: 'root'
    },
    // estado base
    withState(initialState),
    withComputed(({ products }) => ({
        productsCount: computed(() => products().length),
        sortedProducts: computed(() => [...products()].sort((a, b) => a.title.localeCompare(b.title)))
    })),

    // métodos que permiten actualizar el estado
    withMethods((store) => ({
        setProducts(products: Product[]) {
            patchState(store, { products, loading: false, error: null})
        },
        setLoading(loading: boolean) {
            patchState(store, { loading })
        },
        setError(error: string) {
            patchState(store, { error, loading: false })
        },
        addProduct(product: Product) {
            patchState(store, {
                products: [...store.products(), product]
            });
        },
        updateProduct(id: number, updates: Partial<Product>) {
            const products = store.products().map( p => p.id === id ? { ...p, ...updates }: p)
            patchState(store, { products })
        },
        removeProduct(id: number) {
            const products = store.products().filter(p => p.id !== id);
            patchState(store, { products })
        }
    }))
)