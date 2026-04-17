import { Component, EventEmitter, Output, inject } from "@angular/core";
import { Router } from "@angular/router";
import { LogoutService } from "src/app/services/logout.service";

@Component({
  selector: "app-logout",
  templateUrl: "./logout.component.html",
  styleUrls: ["./logout.component.scss"],
})
export class LogoutComponent {
  logoutService = inject(LogoutService);

  @Output() isNotLoggedIn = new EventEmitter<string>();

  logout() {
    this.logoutService.logout();
    this.isNotLoggedIn.emit("isNotLoggedIn");
  }
}
