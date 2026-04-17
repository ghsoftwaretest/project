import { Injectable, inject } from "@angular/core";
import PocketBase from "PocketBase";
import { IsLoggedInService } from "./is-logged-in.service";
import { Router } from "@angular/router";
import { Subject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class LogoutService {
  isLoggedInService = inject(IsLoggedInService);

  router = inject(Router);

  buttonMessage: string = "";

  clearInactivityTimeout: Subject<boolean> = new Subject();

  async logout() {
    const pb = new PocketBase("http://127.0.0.1:8090");
    pb.authStore.clear();
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("invoiceForm");
    localStorage.clear();
    sessionStorage.clear();
    this.isLoggedInService.isLoggedIn = false;
    this.router.navigateByUrl("/");
    this.buttonMessage = "Boli ste odhlásený/á. Pokračujte prihlásením.";
    this.clearInactivityTimeout.next(true);
  }
}
