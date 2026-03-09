import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredRoles = route.data['roles'] as string[];
  
  if (!authService.currentUserValue) {
    router.navigate(['/login']);
    return false;
  }
  
  if (requiredRoles && !authService.hasRole(requiredRoles)) {
    router.navigate(['/dashboard']);
    return false;
  }
  
  return true;
};
