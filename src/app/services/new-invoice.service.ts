import { Injectable } from "@angular/core";
import PocketBase from "PocketBase";
import { environment } from "src/environments/environment.development";

@Injectable({
  providedIn: "root",
})
export class NewInvoiceService {
  async createInvoice(data: {}) {
    const pb = new PocketBase(environment.baseUrl);
    const record = await pb.collection("invoices").create(data);
    return record;
  }

  async updateInvoice(id: string, data: {}) {
    const pb = new PocketBase(environment.baseUrl);
    const record = await pb.collection("invoices").update(id, data);
    return record;
  }

  async deleteInvoice(id: string) {
    const pb = new PocketBase(environment.baseUrl);
    const record = await pb.collection("invoices").delete(id);
    return record;
  }
}
