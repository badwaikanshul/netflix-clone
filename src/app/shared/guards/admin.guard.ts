import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from '../services/auth-service.service';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService= inject(AuthServiceService);
 const router = inject(Router);

 if(authService.isLoggedIn() && authService.isAdmin()){
  return true;
 }
  router.navigate(['/home']);
  return false;
};
