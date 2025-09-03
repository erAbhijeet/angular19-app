import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CommonService } from '../services/common-service';

export const loginAuthGuard: CanActivateFn = (route, state) => {

  const router = inject(Router)
  const commonService = inject(CommonService)
  if(localStorage.getItem("mgmtAppUser") == 'admin'){
    commonService.objSubRole$.next('admin');
    commonService.objBehaviorSubRole$.next('admin');
      return true;
    }else{
      localStorage.removeItem("mgmtAppUser");
      alert('You are not authorized to login');
      router.navigateByUrl('login');
      return false;
    }
};
