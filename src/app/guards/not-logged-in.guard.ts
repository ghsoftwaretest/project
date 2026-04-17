import { Injectable, inject } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import { IsLoggedInService } from "../services/is-logged-in.service";

@Injectable({
  providedIn: "root",
})
export class NotLoggedInGuard implements CanActivate {
  isLoggedInService = inject(IsLoggedInService);

  router = inject(Router);

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): boolean {
    
    
    if (!this.isLoggedInService.isLoggedIn) {
      return true;
    } else {
      this.router.navigateByUrl("pouzivatel/moje-faktury");
      return false;
    }
  }
}
