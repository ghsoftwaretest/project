import {
  Component,
  EventEmitter,
  OnDestroy,
  Output,
  inject,
} from "@angular/core";
import { FormControl, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { IsLoggedInService } from "src/app/services/is-logged-in.service";
import { LoginService } from "src/app/services/login.service";
import { LogoutService } from "src/app/services/logout.service";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
})
export class LoginComponent implements OnDestroy {
  loginService = inject(LoginService);

  isLoggedInService = inject(IsLoggedInService);

  logoutService = inject(LogoutService);

  router = inject(Router);

  loginForm = new FormGroup({
    email: new FormControl<string | null>(null),
    password: new FormControl<string | null>(null),
  });

  showPassword: boolean = false;

  buttonMessage: string = this.logoutService.buttonMessage;

  @Output() buttonMessageDisplayed: EventEmitter<any> = new EventEmitter();

  loginInProcess: boolean = false;

  @Output() loginInProcessMessage: EventEmitter<any> = new EventEmitter();

  registrationInProcess: boolean = false;

  @Output() loginProcessComplete: EventEmitter<any> = new EventEmitter();

  async login() {
    try {
      this.loginInProcess = true;
      this.loginInProcessMessage.emit();
      this.buttonMessage = "Čakajte.";
      this.buttonMessageDisplayed.emit();
      await this.loginService.login(
        this.loginForm.value.email!,
        this.loginForm.value.password!,
      );
      localStorage.setItem("isLoggedIn", "user");
      this.isLoggedInService.isLoggedIn = true;
      this.loginForm.reset();
      this.buttonMessage = "";
      this.router.navigateByUrl("/pouzivatel");
    } catch (error) {
      this.router.navigateByUrl("/");
      
      

      if ((error as any).name === "ClientResponseError 400") {
        this.buttonMessage =
          "Prihlásenie nebolo úspešné. Zadaný e-mail alebo heslo je nesprávne.";
      } else {
        this.buttonMessage =
          "Vyskytla sa chyba. Prihlásenie nebolo úspešné. Skúste to neskôr.";
      }
    } finally {
      this.loginForm.reset();
      this.loginProcessComplete.emit();
      this.loginInProcess = false;
    }
  }

  showPasswordFunction() {
    if (this.showPassword === false) {
      this.showPassword = true;
    } else {
      this.showPassword = false;
    }
  }

  buttonMessageFunction() {
    this.buttonMessage = "";
  }

  ngOnDestroy() {
    this.logoutService.buttonMessage = "";
  }
}
