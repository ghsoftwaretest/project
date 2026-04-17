import { Component, EventEmitter, Output, inject } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { RegistrationService } from "src/app/services/registration.service";

@Component({
  selector: "app-registration",
  templateUrl: "./registration.component.html",
  styleUrls: ["./registration.component.scss"],
})
export class RegistrationComponent {
  registrationService = inject(RegistrationService);

  registrationForm = new FormGroup({
    email: new FormControl<string | null>(null, [Validators.email]),
    password: new FormControl<string | null>(null),
    passwordConfirm: new FormControl<string | null>(null),
  });

  showPassword: boolean = false;

  buttonMessage = "";

  buttonMessageColor = "green";

  @Output() buttonMessageDisplayed: EventEmitter<any> = new EventEmitter();

  registrationInProcess: boolean = false;

  @Output() registrationInProcessMessage: EventEmitter<any> =
    new EventEmitter();

  loginInProcess: boolean = false;

  @Output() registrationProcessComplete: EventEmitter<any> = new EventEmitter();

  async createUser() {
    try {
      this.registrationInProcess = true;
      this.registrationInProcessMessage.emit();
      this.buttonMessageColor = "red";
      this.buttonMessage = "Čakajte.";
      this.buttonMessageDisplayed.emit();

      const record = await this.registrationService.createUser(
        this.registrationForm.value,
      );
      this.buttonMessageColor = "blue";
      this.buttonMessage =
        "Registrácia bola úspešná. Teraz sa môžete prihlásiť.";
      this.registrationForm.reset();
    } catch (error) {
      
      this.buttonMessageColor = "red";
      if ((error as any).name === "ClientResponseError 400") {
        this.buttonMessage =
          "Registrácia nebola úspešná. Zadajte e-mail, heslo a pre potvrdenie hesla zadajte heslo ešte raz.";
      } else {
        this.buttonMessage =
          "Vyskytla sa chyba. Registrácia nebola úspešná. Skúste to neskôr.";
      }
    } finally {
      this.registrationForm.reset();
      this.registrationProcessComplete.emit();
      this.registrationInProcess = false;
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
}
