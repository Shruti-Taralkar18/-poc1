import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router=inject(Router);
  const isLocalStorage=localStorage.getItem("LoginEmail");
  if(isLocalStorage==null){
   router.navigateByUrl("/login");
    return false;
  }else{
   return true;
  }
};
