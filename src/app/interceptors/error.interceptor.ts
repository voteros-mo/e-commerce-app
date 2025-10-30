import { inject } from "@angular/core";
import { ProductStore } from "../products.store";
import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { catchError, throwError } from "rxjs";
import { ErrorStore } from "../error.store";

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorStore = inject(ErrorStore);
  const productsStore = inject(ProductStore);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Limpiar loading states
      productsStore.setLoading(false);

      // Manejar diferentes tipos de errores
      let errorMessage = 'Error desconocido';

      switch (error.status) {
        case 0:
          errorMessage = 'Error de conexión. Verifica tu conexión a internet.';
          break;
        case 400:
          errorMessage = 'Solicitud incorrecta.';
          break;
        case 401:
          errorMessage = 'No autorizado. Inicia sesión nuevamente.';
          break;
        case 403:
          errorMessage = 'Acceso denegado.';
          break;
        case 404:
          errorMessage = 'Recurso no encontrado.';
          break;
        case 500:
          errorMessage = 'Error interno del servidor.';
          break;
        default:
          errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`;
      }

      // Actualizar stores con el error
      errorStore.setError(errorMessage, error.status);
      productsStore.setError(errorMessage);

      return throwError(() => error);
    })
  );
};
