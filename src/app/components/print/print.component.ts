import { Component, OnInit, inject } from "@angular/core";
import { Router } from "@angular/router";
import { IsLoggedInService } from "src/app/services/is-logged-in.service";
import { PrintService } from "src/app/services/print.service";
import { InvoiceModel } from "src/app/models/invoice.model";

@Component({
  selector: "app-print",
  templateUrl: "./print.component.html",
  styleUrls: ["./print.component.scss"],
})
export class PrintComponent implements OnInit {
  printService = inject(PrintService);

  isLoggedInService = inject(IsLoggedInService);

  router = inject(Router);

  isLoggedIn!: boolean;

  invoice!: InvoiceModel;

  vat: boolean = this.printService.vat;

  printPage() {
    print();
  }

  ngOnInit(): void {
    this.isLoggedIn = this.isLoggedInService.isLoggedIn;

    if (this.isLoggedIn) {
      this.router.navigateByUrl("pouzivatel/tlac");
    } else {
    }

    if (this.printService.printNewInvoiceForm !== undefined) {
      this.invoice = this.printService.printNewInvoiceForm;
    } else if (localStorage.getItem("invoiceForm") !== null) {
      this.invoice = JSON.parse(localStorage.getItem("invoiceForm")!);
      this.vat = this.invoice.supplier_vat;
    } else {
    }

    setTimeout(this.printPage, 20);
  }
}
