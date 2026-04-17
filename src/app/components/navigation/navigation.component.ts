import { Component, Input, inject } from "@angular/core";
import { IsLoggedInService } from "src/app/services/is-logged-in.service";
import { LoggedInService } from "src/app/services/logged-in.service";

@Component({
  selector: "app-navigation",
  templateUrl: "./navigation.component.html",
  styleUrls: ["./navigation.component.scss"],
})
export class NavigationComponent {
  loggedInService = inject(LoggedInService);

  isLoggedInService = inject(IsLoggedInService);

  @Input() isLoggedIn!: boolean;

  userEmail!: string;

  ngOnInit() {
    this.loggedInService.auth();
    this.userEmail = this.loggedInService.userEmail;
    this.isLoggedIn = this.isLoggedInService.isLoggedIn;
  }

  isNotLoggedIn() {
    this.isLoggedIn = false;
    
  }

  isDisabled(e: HTMLElement): boolean {
    return e.scrollWidth <= e.clientWidth;
  }
}
