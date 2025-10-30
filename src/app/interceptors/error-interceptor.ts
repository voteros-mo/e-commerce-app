import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError(( error: HttpErrorResponse ) => {
      let errorMessage = "Ha ocurrido un error";
      if (error.error instanceof ErrorEvent) {
        errorMessage = error.error.message;
      } else {
        switch(error.status) {
          case 400:
            errorMessage = 'Bad request';
            break;
          case 401:
            errorMessage = 'Unauthorized';
            break;
          case 404:
            errorMessage = 'Resource not found';
            break;
          case 500:
            errorMessage = 'Server error';
            break;
          default:
            errorMessage = `Error: ${error.status}`;
        }
      }
      console.error("HTTP Error:", errorMessage, error);

      return throwError(() => error);
    })
  );
};
