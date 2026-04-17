import { Injectable, inject } from "@angular/core";
import PocketBase from "PocketBase";
import { environment } from "src/environments/environment.development";
import { LoggedInService } from "./logged-in.service";

@Injectable({
  providedIn: "root",
})
export class MyInvoicesService {
  loggedInService = inject(LoggedInService);

  async getInvoices() {
    this.loggedInService.auth();
    const pb = new PocketBase(environment.baseUrl);

    const records = await pb.collection("invoices").getFullList({
      filter: `user = "${this.loggedInService.userId}"`,
    });
    return records;
  }
}
