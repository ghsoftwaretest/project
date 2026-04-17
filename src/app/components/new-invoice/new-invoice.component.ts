import { Component, inject, OnDestroy, OnInit } from "@angular/core";
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
} from "@angular/forms";
import { LoggedInService } from "src/app/services/logged-in.service";
import { NewInvoiceService } from "src/app/services/new-invoice.service";
import { PrintService } from "src/app/services/print.service";
import { Router } from "@angular/router";
import { CdkDragDrop, moveItemInArray } from "@angular/cdk/drag-drop";
import { ConfirmationDialogComponent } from "../confirmation-dialog/confirmation-dialog.component";
import { MatDialog, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { InvoiceCustomModelControls } from "src/app/models/invoice.model";
import { IsLoggedInService } from "src/app/services/is-logged-in.service";

@Component({
  selector: "app-new-invoice",
  templateUrl: "./new-invoice.component.html",
  styleUrls: ["./new-invoice.component.scss"],
})
export class NewInvoiceComponent implements OnInit, OnDestroy {
  newInvoiceService = inject(NewInvoiceService);

  loggedInService = inject(LoggedInService);

  isLoggedInService = inject(IsLoggedInService);

  printService = inject(PrintService);

  router = inject(Router);

  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {}

  user = this.loggedInService.userId;

  isLoggedIn: boolean = this.isLoggedInService.isLoggedIn;

  dragRowsText: string = "Potiahnutím môžete zmeniť poradie riadkov.";

  newInvoiceForm = new FormGroup({
    invoice_number: new FormControl<string | null>(null),
    delivery_date: new FormControl<Date | null>(null),
    issue_date: new FormControl<Date | null>(null),
    due_date: new FormControl<Date | null>(null),
    invoice_custom: new FormArray([
      new FormGroup<{}>({
        invoice_custom_name: new FormControl<string | null>(null),
        invoice_custom_content: new FormControl<string | null>(null),
      }),
    ]),
    miscellaneous: new FormControl<string | null>(null),
    supplier: new FormControl<string | null>(null),
    supplier_street: new FormControl<string | null>(null),
    supplier_postal: new FormControl<string | null>(null),
    supplier_city: new FormControl<string | null>(null),
    supplier_country: new FormControl<string | null>(null),
    supplier_number: new FormControl<string | null>(null),
    supplier_tax_number: new FormControl<string | null>(null),
    supplier_vat: new FormControl<boolean>(false),
    supplier_vat_number: new FormControl<string | null>(null),
    supplier_iban: new FormControl<string | null>(null),
    supplier_symbol: new FormControl<string | null>(null),
    supplier_custom: new FormArray([
      new FormGroup<{}>({
        supplier_custom_name: new FormControl<string | null>(null),
        supplier_custom_content: new FormControl<string | null>(null),
      }),
    ]),
    client: new FormControl<string | null>(null),
    client_street: new FormControl<string | null>(null),
    client_postal: new FormControl<string | null>(null),
    client_city: new FormControl<string | null>(null),
    client_country: new FormControl<string | null>(null),
    client_number: new FormControl<string | null>(null),
    client_custom: new FormArray([
      new FormGroup<{}>({
        client_custom_name: new FormControl<string | null>(null),
        client_custom_content: new FormControl<string | null>(null),
      }),
    ]),
    services: new FormArray([
      new FormGroup({
        services_item: new FormControl<string | null>(null),
        services_unit: new FormControl<string | null>(null),
        services_quantity: new FormControl<string | null>(
          null,
          this.numberValidator,
        ),
        services_price: new FormControl<string | null>(
          null,
          this.numberValidator,
        ),
        services_vat: new FormControl<string | null>(
          null,
          this.numberValidator,
        ),
        services_price_vat: new FormControl<string | null>(null),
        services_amount: new FormControl<string | null>(null),
      }),
    ]),
    total: new FormControl<string | null>(null),
    services_custom: new FormArray([
      new FormGroup<{}>({
        services_custom_name: new FormControl<string | null>(null),
        services_custom_content: new FormControl<string | null>(null),
      }),
    ]),
    user: new FormControl<string>(this.user),
  });

  numberValidator(control: AbstractControl) {
    if (
      typeof Number(control.value) !== "number" ||
      isNaN(Number(control.value))
    ) {
      return { numberValidator: true };
    }
    return null;
  }

  dateValidator(date: string) {
    let pattern1: RegExp = /^([1-9]|[12][0-9]|3[01]).([1-9]|1[012]).\d{4}/;
    let pattern2: RegExp = /^(0[1-9]|[12][0-9]|3[01]).(0[1-9]|1[012]).\d{4}/;
    if (pattern1.test(date) === false && pattern2.test(date) === false) {
      return false;
    }
    return true;
  }

  addServices() {
    (<FormArray>this.newInvoiceForm.get("services")).push(
      new FormGroup({
        services_item: new FormControl<string | null>(null),
        services_unit: new FormControl<string | null>(null),
        services_quantity: new FormControl<string | null>(
          null,
          this.numberValidator,
        ),
        services_price: new FormControl<string | null>(
          null,
          this.numberValidator,
        ),
        services_vat: new FormControl<string | null>(
          null,
          this.numberValidator,
        ),
        services_price_vat: new FormControl<string | null>(null),
        services_amount: new FormControl<string | null>(null),
      }),
    );
  }

  removeServices(i: number) {
    if ((<FormArray>this.newInvoiceForm.get("services")).length > 1) {
      (<FormArray>this.newInvoiceForm.get("services")).removeAt(i);
    } else {
    }
  }

  addInvoiceCustom() {
    (<FormArray>this.newInvoiceForm.get("invoice_custom")).push(
      new FormGroup({
        invoice_custom_name: new FormControl<string | null>(null),
        invoice_custom_content: new FormControl<string | null>(null),
      }),
    );
  }

  removeInvoiceCustom(i: number) {
    if ((<FormArray>this.newInvoiceForm.get("invoice_custom")).length > 1) {
      (<FormArray>this.newInvoiceForm.get("invoice_custom")).removeAt(i);
    } else {
    }
  }

  addSupplierCustom() {
    (<FormArray>this.newInvoiceForm.get("supplier_custom")).push(
      new FormGroup({
        supplier_custom_name: new FormControl<string | null>(null),
        supplier_custom_content: new FormControl<string | null>(null),
      }),
    );
  }

  removeSupplierCustom(i: number) {
    if ((<FormArray>this.newInvoiceForm.get("supplier_custom")).length > 1) {
      (<FormArray>this.newInvoiceForm.get("supplier_custom")).removeAt(i);
    } else {
    }
  }

  addClientCustom() {
    (<FormArray>this.newInvoiceForm.get("client_custom")).push(
      new FormGroup({
        client_custom_name: new FormControl<string | null>(null),
        client_custom_content: new FormControl<string | null>(null),
      }),
    );
  }

  removeClientCustom(i: number) {
    if ((<FormArray>this.newInvoiceForm.get("client_custom")).length > 1) {
      (<FormArray>this.newInvoiceForm.get("client_custom")).removeAt(i);
    } else {
    }
  }

  addServicesCustom() {
    (<FormArray>this.newInvoiceForm.get("services_custom")).push(
      new FormGroup({
        services_custom_name: new FormControl<string | null>(null),
        services_custom_content: new FormControl<string | null>(null),
      }),
    );
  }

  removeServicesCustom(i: number) {
    if ((<FormArray>this.newInvoiceForm.get("services_custom")).length > 1) {
      (<FormArray>this.newInvoiceForm.get("services_custom")).removeAt(i);
    } else {
    }
  }

  clickCreateInvoice: boolean = false;

  id!: string;

  vat: boolean = false;

  buttonMessage = "";
  buttonMessageColor: string = "red";
  buttonMessageTimeout: number = 7000;
  invoiceButtonPressed: string[] = [];

  async createInvoice() {
    try {
      this.buttonMessage = "Čakajte.";
      const record = await this.newInvoiceService.createInvoice(
        this.newInvoiceForm.value,
      );
      this.id = record.id;
      this.clickCreateInvoice = true;
      this.invoiceButtonPressed.push("create");
      this.buttonMessageColor = "blue";
      let buttonMessage = "Nová faktúra bola uložená.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    } catch (error) {
      this.invoiceButtonPressed.push("create error");
      this.buttonMessageColor = "red";
      let buttonMessage =
        "Vyskytla sa chyba. Faktúra nebola uložená. Skúste to neskôr.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    }
  }

  async updateInvoice() {
    try {
      this.buttonMessage = "Čakajte.";
      await this.newInvoiceService.updateInvoice(
        this.id,
        this.newInvoiceForm.value,
      );
      this.invoiceButtonPressed.push("update");
      this.buttonMessageColor = "blue";
      let buttonMessage = "Faktúra bola aktualizovaná.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    } catch (error) {
      this.invoiceButtonPressed.push("update error");
      this.buttonMessageColor = "red";
      let buttonMessage =
        "Vyskytla sa chyba. Faktúra nebola aktualitovaná. Skúste to neskôr.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    }
  }

  async deleteInvoice() {
    try {
      this.buttonMessage = "Čakajte";
      await this.newInvoiceService.deleteInvoice(this.id);

      this.newInvoiceForm.reset({ supplier_vat: false });

      this.clickCreateInvoice = false;
      this.invoiceButtonPressed.push("delete");
      this.buttonMessageColor = "red";
      let buttonMessage = "Faktúra bola vymazaná.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    } catch (error) {
      this.invoiceButtonPressed.push("delete error");
      this.buttonMessageColor = "red";
      let buttonMessage =
        "Vyskytla sa chyba. Faktúra nebola vymazaná. Skúste to neskôr.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    }
  }

  setTimeoutFunction(buttonMessage: string) {
    const setTimeoutButtonMessage = setTimeout(() => {
      this.buttonMessage === buttonMessage &&
      (this.invoiceButtonPressed.length !== 2 ||
        this.invoiceButtonPressed[0] !== this.invoiceButtonPressed[1])
        ? ((this.buttonMessage = ""), this.invoiceButtonPressed.shift())
        : this.invoiceButtonPressed.shift();
    }, this.buttonMessageTimeout);
  }

  reset() {
    this.newInvoiceForm.reset();
  }

  printPage() {
    this.printService.printNewInvoiceForm = this.newInvoiceForm.value;
    this.printService.vat = this.vat;
    this.printService.component = "new-invoice";
    if (this.isLoggedIn) {
      this.router.navigateByUrl("pouzivatel/tlac");
    } else {
      this.router.navigateByUrl("tlac");
    }
  }

  valueChangesFunction(i: number) {
    const service: FormGroup = this.newInvoiceForm.controls.services.at(i);
    const service_quantity: AbstractControl =
      service.controls["services_quantity"];
    const service_price: AbstractControl = service.controls["services_price"];
    const service_vat: AbstractControl = service.controls["services_vat"]!;

    service_quantity!.valueChanges.subscribe((service_quantity) => {
      this.valueChangesCalculation(
        service,
        service_quantity,
        service.value["services_price"],
      );
    });
    service_price!.valueChanges.subscribe((service_price) => {
      this.valueChangesCalculation(
        service,
        service.value["services_quantity"],
        service_price,
      );
    });
    service_vat!.valueChanges.subscribe((service_vat) => {
      this.vatFunction(
        service,
        service.value["services_quantity"],
        service.value["services_price"],
        service_vat,
      );
    });
  }

  valueChangesCalculation(
    service: FormGroup,
    service_quantity: string,
    service_price: string,
  ) {
    const service_amount = (
      Number(service_quantity) * Number(service_price)
    ).toString();

    if (
      typeof service_quantity !== "string" ||
      isNaN(Number(service_quantity)) ||
      service_quantity === "" ||
      typeof service_price !== "string" ||
      typeof Number(service_price) !== "number" ||
      isNaN(Number(service_price)) ||
      service_price === ""
    ) {
      service.patchValue({ services_amount: null }, { emitEvent: false });
    } else {
      service.patchValue(
        { services_amount: service_amount },
        { emitEvent: false },
      );
    }

    if (this.vat) {
      let services_price_vatArray: string[] = [];
      let services = this.newInvoiceForm.get("services")!.value;
      for (let service of services) {
        services_price_vatArray.push(service.services_price_vat!);
      }
      
      if (
        services_price_vatArray.every(
          (services_price_vat) => services_price_vat === null,
        )
      ) {
        this.newInvoiceForm.patchValue({ total: null }, { emitEvent: false });
      } else {
        this.totalFunction();
      }
    } else {
      let services_amountArray: string[] = [];
      let services = this.newInvoiceForm.get("services")!.value;
      for (let service of services) {
        services_amountArray.push(service.services_amount!);
      }
      
      if (
        services_amountArray.every(
          (services_amount) => services_amount === null,
        )
      ) {
        this.newInvoiceForm.patchValue({ total: null }, { emitEvent: false });
      } else {
        this.totalFunction();
      }
    }
  }

  vatFunction(
    service: FormGroup,
    service_quantity: string | null | undefined,
    service_price: string | null | undefined,
    service_vat: string | null | undefined,
  ) {
    const service_price_vat = (
      Number(service_quantity) *
      Number(service_price) *
      (1 + Number(service_vat) / 100)
    )
      .toFixed(2)
      .toString();

    if (
      typeof service_quantity !== "string" ||
      isNaN(Number(service_quantity)) ||
      service_quantity === "" ||
      typeof service_price !== "string" ||
      typeof Number(service_price) !== "number" ||
      isNaN(Number(service_price)) ||
      service_price === "" ||
      typeof service_vat !== "string" ||
      isNaN(Number(service_vat)) ||
      service_vat === ""
    ) {
      service.patchValue({ services_price_vat: null }, { emitEvent: false });
    } else {
      service.patchValue(
        { services_price_vat: service_price_vat },
        { emitEvent: false },
      );
    }

    this.totalFunction();
  }

  totalFunction() {
    if (this.vat) {
      let services_price_vatArray: string[] = [];
      let services = this.newInvoiceForm.get("services")!.value;
      for (let service of services) {
        services_price_vatArray.push(service.services_price_vat!);
      }
      
      if (
        services_price_vatArray.every(
          (services_price_vat) => services_price_vat === null,
        )
      ) {
        this.newInvoiceForm.patchValue({ total: null }, { emitEvent: false });
      } else {
        const totalValue = this.newInvoiceForm.value["services"]!.map(
          (service) => {
            return service.services_price_vat;
          },
        )
          .reduce((acc, cur) => {
            return Number(acc) + Number(cur);
          }, 0)
          .toFixed(2)
          .toString();

        this.newInvoiceForm.patchValue(
          { total: totalValue },
          { emitEvent: false },
        );
      }
    } else {
      let services_amountArray: string[] = [];
      let services = this.newInvoiceForm.get("services")!.value;
      for (let service of services) {
        services_amountArray.push(service.services_amount!);
      }
      
      if (
        services_amountArray.every(
          (services_amount) => services_amount === null,
        )
      ) {
        this.newInvoiceForm.patchValue({ total: null }, { emitEvent: false });
      } else {
        const totalValue = this.newInvoiceForm.value["services"]!.map(
          (service) => {
            return service.services_amount;
          },
        )
          .reduce((acc, cur) => {
            return Number(acc) + Number(cur);
          }, 0)
          .toFixed(2)
          .toString();

        this.newInvoiceForm.patchValue(
          { total: totalValue },
          { emitEvent: false },
        );
      }
    }
  }

  ngOnInit(): void {
    if (this.isLoggedIn && window.location.href !== "pouzivatel/nova-faktura") {
      this.router.navigateByUrl("pouzivatel/nova-faktura");
    } else {
    }

    if (localStorage["invoiceForm"]!) {
      const invoiceForm = JSON.parse(localStorage.getItem("invoiceForm")!);

      if (invoiceForm.invoice_custom.length > 1) {
        for (let i = 0; i < invoiceForm.invoice_custom.length - 1; i++) {
          this.addInvoiceCustom();
        }
      } else {
      }

      if (invoiceForm.supplier_custom.length > 1) {
        for (let i = 0; i < invoiceForm.supplier_custom.length - 1; i++) {
          this.addSupplierCustom();
        }
      } else {
      }

      if (invoiceForm.client_custom.length > 1) {
        for (let i = 0; i < invoiceForm.client_custom.length - 1; i++) {
          this.addClientCustom();
        }
      } else {
      }

      if (invoiceForm.services.length > 1) {
        for (let i = 0; i < invoiceForm.services.length - 1; i++) {
          this.addServices();
        }
      } else {
      }

      if (invoiceForm.services_custom.length > 1) {
        for (let i = 0; i < invoiceForm.services_custom.length - 1; i++) {
          this.addServicesCustom();
        }
      } else {
      }

      this.newInvoiceForm.patchValue(invoiceForm);
      this.vat = invoiceForm.supplier_vat;

      localStorage.removeItem("newInvoice");
    } else {
    }

    this.valueChangesFunction(0);
  }

  ngOnDestroy(): void {
    localStorage.setItem(
      "invoiceForm",
      JSON.stringify(this.newInvoiceForm.value),
    );
  }

  drop(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.newInvoiceForm.controls.services.controls,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("services")!
      .updateValueAndValidity({ onlySelf: false });
  }

  dropInvoiceCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.newInvoiceForm.controls.invoice_custom.controls,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("invoice_custom")!
      .updateValueAndValidity({ onlySelf: false });
  }

  dropSupplierCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.newInvoiceForm.controls.supplier_custom.controls,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("supplier_custom")!
      .updateValueAndValidity({ onlySelf: false });
  }

  dropClientCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.newInvoiceForm.controls.client_custom.controls,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("client_custom")!
      .updateValueAndValidity({ onlySelf: false });
  }

  dropServicesCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.newInvoiceForm.controls.services_custom.controls,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("services_custom")!
      .updateValueAndValidity({ onlySelf: false });
  }

  confirmDeleteInvoice(): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: "Naozaj chcete vymazať faktúru?",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!!result) {
        this.deleteInvoice();
        this.clickCreateInvoice = false;
      }
    });
  }

  confirmResetButton(): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: "Naozaj chcete vyčistiť formulár?",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.resetButton();
      }
    });
  }

  resetButton() {
    this.newInvoiceForm.reset({
      supplier_vat: this.newInvoiceForm.get("supplier_vat")!.value,
    });

    this.newInvoiceForm.setControl(
      "invoice_custom",
      new FormArray([
        new FormGroup<{}>({
          invoice_custom_name: new FormControl<string | null>(null),
          invoice_custom_content: new FormControl<string | null>(null),
        }),
      ]),
    );
    this.newInvoiceForm.setControl(
      "supplier_custom",
      new FormArray([
        new FormGroup<{}>({
          supplier_custom_name: new FormControl<string | null>(null),
          supplier_custom_content: new FormControl<string | null>(null),
        }),
      ]),
    );
    this.newInvoiceForm.setControl(
      "client_custom",
      new FormArray([
        new FormGroup<{}>({
          client_custom_name: new FormControl<string | null>(null),
          client_custom_content: new FormControl<string | null>(null),
        }),
      ]),
    );
    this.newInvoiceForm.setControl(
      "services",
      new FormArray([
        new FormGroup({
          services_item: new FormControl<string | null>(null),
          services_unit: new FormControl<string | null>(null),
          services_quantity: new FormControl<string | null>(
            null,
            this.numberValidator,
          ),
          services_price: new FormControl<string | null>(
            null,
            this.numberValidator,
          ),
          services_vat: new FormControl<string | null>(
            null,
            this.numberValidator,
          ),
          services_price_vat: new FormControl<string | null>(null),
          services_amount: new FormControl<string | null>(null),
        }),
      ]),
    );
    this.newInvoiceForm.setControl(
      "services_custom",
      new FormArray([
        new FormGroup<{}>({
          services_custom_name: new FormControl<string | null>(null),
          services_custom_content: new FormControl<string | null>(null),
        }),
      ]),
    );

    localStorage.removeItem("invoiceForm");

    this.invoiceButtonPressed.push("form reset");
    this.buttonMessageColor = "red";
    let buttonMessage = "Formulár bol vyčistený.";
    this.buttonMessage = buttonMessage;
    this.setTimeoutFunction(buttonMessage);
  }

  blurFunction(event: Event) {
    (event.target as HTMLInputElement).scrollLeft = 0;
  }

  isDisabled(e: HTMLInputElement): boolean {
    return e.scrollWidth <= e.clientWidth;
  }
}
