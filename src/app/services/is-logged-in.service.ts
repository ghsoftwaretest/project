import { Injectable, OnInit } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class IsLoggedInService implements OnInit {
  isLoggedIn: boolean = this.isLogged();

  isLogged(): boolean {
    const isLogged = localStorage.getItem("isLoggedIn");
    if (isLogged === "user") {
      return true;
    } else {
      return false;
    }
  }

  ngOnInit(): void {
    this.isLogged();
  }
}
