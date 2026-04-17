import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class PrintService {
  constructor() {}

  printNewInvoiceForm!: any;

  vat!: boolean;

  component!: string;
}
