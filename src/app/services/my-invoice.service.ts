import { Injectable } from "@angular/core";
import { InvoiceModel } from "src/app/models/invoice.model";

@Injectable({
  providedIn: "root",
})
export class MyInvoiceService {
  invoice!: InvoiceModel;
}
