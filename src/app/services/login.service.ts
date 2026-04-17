import { Injectable, inject } from "@angular/core";
import PocketBase from "PocketBase";

@Injectable({
  providedIn: "root",
})
export class LoginService {
  pb = new PocketBase("http://127.0.0.1:8090");

  async login(email: string, password: string) {
    const authData = await this.pb
      .collection("users")
      .authWithPassword(email, password);
  }
}
