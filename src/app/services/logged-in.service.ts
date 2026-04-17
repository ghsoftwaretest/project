import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class LoggedInService {
  userId!: string;

  token!: string;

  userEmail!: string;

  auth() {
    const authString = localStorage.getItem("pocketbase_auth");
    const authObject = JSON.parse(authString!);
    this.token = authObject.token;
    this.userId = authObject.model.id;
    this.userEmail = authObject.model.email;
  }
}
