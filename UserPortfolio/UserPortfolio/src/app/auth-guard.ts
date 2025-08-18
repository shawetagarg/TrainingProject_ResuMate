import { inject } from '@angular/core';
import { CanActivateFn,ActivatedRouteSnapshot,
  RouterStateSnapshot,Router } from '@angular/router';

  export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const username = sessionStorage.getItem('username');
console.log('Guard checking username:', sessionStorage.getItem('username'));
  if (username) {
    return true; 
  } else {
    // router.navigate(['/login']);
    // return false; 
    return router.parseUrl('/login');
  }
};
