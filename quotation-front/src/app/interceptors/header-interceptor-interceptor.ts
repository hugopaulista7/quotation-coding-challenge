import { HttpInterceptorFn } from '@angular/common/http';
import { StorageKey, StorageService } from '../services/storage';

export const headerInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const token = StorageService.get(StorageKey.AUTH_TOKEN);

  req = req.clone({
    setHeaders: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  if (!token) {
    return next(req);
  }

  const newreq = req.clone({
    setHeaders: {
      Authorization: 'Bearer ' + token,
    },
  });
  return next(newreq);
};
