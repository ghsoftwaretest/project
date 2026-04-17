import { Component, OnInit, inject } from "@angular/core";
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
} from "@angular/forms";
import { Router } from "@angular/router";
import { LoggedInService } from "src/app/services/logged-in.service";
import { MyInvoiceService } from "src/app/services/my-invoice.service";
import { NewInvoiceService } from "src/app/services/new-invoice.service";
import {
  ClientCustomModelControls,
  InvoiceCustomModelControls,
  InvoiceModel,
  ServicesCustomModelControls,
  ServicesModel,
  ServicesModelControls,
  SupplierCustomModelControls,
} from "src/app/models/invoice.model";
import { CdkDragDrop, moveItemInArray } from "@angular/cdk/drag-drop";
import { PrintService } from "src/app/services/print.service";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ConfirmationDialogComponent } from "../confirmation-dialog/confirmation-dialog.component";

@Component({
  selector: "app-my-invoice",
  templateUrl: "./my-invoice.component.html",
  styleUrls: ["./my-invoice.component.scss"],
})
export class MyInvoiceComponent implements OnInit {
  newInvoiceService = inject(NewInvoiceService);

  myInvoiceService = inject(MyInvoiceService);

  loggedInService = inject(LoggedInService);

  printService = inject(PrintService);

  router = inject(Router);

  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {}

  newInvoiceForm!: FormGroup;

  invoice!: InvoiceModel;

  id!: string;

  vat: boolean = false;

  dragRowsText: string = "Potiahnutím môžete zmeniť poradie riadkov.";

  formArrayFunction(i: number): FormGroup<ServicesModelControls> {
    return new FormGroup<ServicesModelControls>({
      services_item: new FormControl<string | null>(
        this.invoice.services[i].services_item,
      ),
      services_unit: new FormControl<string | null>(
        this.invoice.services[i].services_unit,
      ),
      services_quantity: new FormControl<string | null>(
        this.invoice.services[i].services_quantity,
        this.numberValidator,
      ),
      services_price: new FormControl<string | null>(
        this.invoice.services[i].services_price,
        this.numberValidator,
      ),
      services_vat: new FormControl<string | null>(
        this.invoice.services[i].services_vat,
        this.numberValidator,
      ),
      services_price_vat: new FormControl<string | null>(
        this.invoice.services[i].services_price_vat,
      ),
      services_amount: new FormControl<string | null>(
        this.invoice.services[i].services_amount,
      ),
    });
  }

  numberValidator(control: AbstractControl) {
    if (
      typeof Number(control.value) !== "number" ||
      isNaN(Number(control.value))
    ) {
      return { numberValidator: true };
    }
    return null;
  }

  formArrayInvoiceCustomFunction(
    i: number,
  ): FormGroup<InvoiceCustomModelControls> {
    return new FormGroup<InvoiceCustomModelControls>({
      invoice_custom_name: new FormControl<string | null>(
        this.invoice.invoice_custom[i].invoice_custom_name,
      ),
      invoice_custom_content: new FormControl<string | null>(
        this.invoice.invoice_custom[i].invoice_custom_content,
      ),
    });
  }

  formArraySupplierCustomFunction(
    i: number,
  ): FormGroup<SupplierCustomModelControls> {
    return new FormGroup<SupplierCustomModelControls>({
      supplier_custom_name: new FormControl<string | null>(
        this.invoice.supplier_custom[i].supplier_custom_name,
      ),
      supplier_custom_content: new FormControl<string | null>(
        this.invoice.supplier_custom[i].supplier_custom_content,
      ),
    });
  }

  formArrayClientCustomFunction(
    i: number,
  ): FormGroup<ClientCustomModelControls> {
    return new FormGroup<ClientCustomModelControls>({
      client_custom_name: new FormControl<string | null>(
        this.invoice.client_custom[i].client_custom_name,
      ),
      client_custom_content: new FormControl<string | null>(
        this.invoice.client_custom[i].client_custom_content,
      ),
    });
  }

  formArrayServicesCustomFunction(
    i: number,
  ): FormGroup<ServicesCustomModelControls> {
    return new FormGroup<ServicesCustomModelControls>({
      services_custom_name: new FormControl<string | null>(
        this.invoice.services_custom[i].services_custom_name,
      ),
      services_custom_content: new FormControl<string | null>(
        this.invoice.services_custom[i].services_custom_content,
      ),
    });
  }

  valueChangesFunction(i: number) {
    const service: AbstractControl = this.newInvoiceForm
      .get("services")!
      .get(i.toString())!;
    const service_quantity: AbstractControl = service.get("services_quantity")!;
    const service_price: AbstractControl = service.get("services_price")!;
    const service_vat: AbstractControl = service.get("services_vat")!;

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
    service: AbstractControl,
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
      this.vatFunction(
        service,
        service_quantity,
        service_price,
        service.value["services_vat"],
      );
    } else {
    }

    if (this.vat) {
      let services_price_vatArray: string[] = [];
      let services = this.newInvoiceForm.get("services")!.value;
      for (let service of services) {
        services_price_vatArray.push(service.services_price_vat!);
      }

      if (
        services_price_vatArray.length === 1 &&
        services_price_vatArray[0] !== null
      ) {
        this.totalFunction();
      } else {
        this.newInvoiceForm.patchValue({ total: null }, { emitEvent: false });
      }
    } else {
      let services_amountArray: string[] = [];
      let services = this.newInvoiceForm.get("services")!.value;
      for (let service of services) {
        services_amountArray.push(service.services_amount!);
      }

      if (
        services_amountArray.length === 1 &&
        services_amountArray[0] !== null
      ) {
        this.totalFunction();
      } else {
        this.newInvoiceForm.patchValue({ total: null }, { emitEvent: false });
      }
    }
  }

  vatFunction(
    service: AbstractControl,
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
          (service: ServicesModel) => {
            return service.services_price_vat;
          },
        )
          .reduce((acc: string, cur: string) => {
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
          (service: ServicesModel) => {
            return service.services_amount;
          },
        )
          .reduce((acc: string, cur: string) => {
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

  ngOnInit() {
    if (
      this.printService.printNewInvoiceForm !== undefined &&
      this.printService.component === "my-invoice"
    ) {
      this.invoice = this.printService.printNewInvoiceForm;
    } else {
      this.invoice = this.myInvoiceService.invoice;
    }

    this.id = this.myInvoiceService.invoice.id;

    this.vat =
      (this.myInvoiceService.invoice.supplier_vat as unknown as string) ===
      "true";

    this.newInvoiceForm = new FormGroup({
      invoice_number: new FormControl<string | null>(
        this.invoice.invoice_number,
      ),
      delivery_date: new FormControl<Date | null>(this.invoice.delivery_date),
      issue_date: new FormControl<Date | null>(this.invoice.issue_date),
      due_date: new FormControl<Date | null>(this.invoice.due_date),
      invoice_custom: new FormArray(
        this.invoice.invoice_custom.map((invoice_custom_item, i) => {
          return this.formArrayInvoiceCustomFunction(i);
        }),
      ),
      miscellaneous: new FormControl<string | null>(this.invoice.miscellaneous),
      supplier: new FormControl<string | null>(this.invoice.supplier),
      supplier_street: new FormControl<string | null>(
        this.invoice.supplier_street,
      ),
      supplier_postal: new FormControl<string | null>(
        this.invoice.supplier_postal,
      ),
      supplier_city: new FormControl<string | null>(this.invoice.supplier_city),
      supplier_country: new FormControl<string | null>(
        this.invoice.supplier_country,
      ),
      supplier_number: new FormControl<string | null>(
        this.invoice.supplier_number,
      ),
      supplier_tax_number: new FormControl<string | null>(
        this.invoice.supplier_number,
      ),
      supplier_vat: new FormControl<boolean>(this.invoice.supplier_vat),
      supplier_vat_number: new FormControl<string | null>(
        this.invoice.supplier_vat_number,
      ),
      supplier_iban: new FormControl<string | null>(this.invoice.supplier_iban),
      supplier_symbol: new FormControl<string | null>(
        this.invoice.supplier_symbol,
      ),
      supplier_custom: new FormArray(
        this.invoice.supplier_custom.map((supplier_custom_item, i) => {
          return this.formArraySupplierCustomFunction(i);
        }),
      ),
      client: new FormControl<string | null>(this.invoice.client),
      client_street: new FormControl<string | null>(this.invoice.client_street),
      client_postal: new FormControl<string | null>(this.invoice.client_postal),
      client_city: new FormControl<string | null>(this.invoice.client_city),
      client_country: new FormControl<string | null>(
        this.invoice.client_country,
      ),
      client_number: new FormControl<string | null>(this.invoice.client_number),
      client_custom: new FormArray(
        this.invoice.client_custom.map((client_custom_item, i) => {
          return this.formArrayClientCustomFunction(i);
        }),
      ),
      services: new FormArray(
        this.invoice.services.map((service, i) => {
          return this.formArrayFunction(i);
        }),
      ),
      total: new FormControl<string | null>(this.invoice.total),
      services_custom: new FormArray(
        this.invoice.services_custom.map((services_custom_item, i) => {
          return this.formArrayServicesCustomFunction(i);
        }),
      ),
      user: new FormControl<string>(this.loggedInService.userId),
    });

    for (let i of Object.keys(this.invoice.services)) {
      this.valueChangesFunction(Number(i));
    }
  }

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
      this.invoiceButtonPressed.push("create");
      this.buttonMessageColor = "blue";
      let buttonMessage = "Nová faktúra bola uložená.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    } catch (error) {
      this.invoiceButtonPressed.push("create error");
      this.buttonMessageColor = "red";
      let buttonMessage =
        "Vyskytla sa chyba. Nová faktúra nebola uložená. Skúste to neskôr.";
      this.buttonMessage = buttonMessage;
      this.setTimeoutFunction(buttonMessage);
    }
  }

  async updateInvoice() {
    try {
      this.buttonMessage = "Čakajte.";
      await this.newInvoiceService.updateInvoice(
        this.id!,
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
      await this.newInvoiceService.deleteInvoice(this.id!);
      this.newInvoiceForm.reset();
      this.invoiceButtonPressed.push("delete");
      this.router.navigateByUrl("/pouzivatel/moje-faktury");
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
    this.invoice.services.push({
      services_item: null,
      services_unit: null,
      services_quantity: null,
      services_price: null,
      services_vat: null,
      services_price_vat: null,
      services_amount: null,
    });
  }

  removeServices(i: number) {
    if (this.invoice.services.length > 1) {
      (<FormArray>this.newInvoiceForm.get("services")).removeAt(i);
      this.invoice.services.splice(i, 1);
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
    this.invoice.invoice_custom.push({
      invoice_custom_name: null,
      invoice_custom_content: null,
    });
  }

  removeInvoiceCustom(i: number) {
    if (this.invoice.invoice_custom.length > 1) {
      (<FormArray>this.newInvoiceForm.get("invoice_custom")).removeAt(i);
      this.invoice.invoice_custom.splice(i, 1);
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
    this.invoice.supplier_custom.push({
      supplier_custom_name: null,
      supplier_custom_content: null,
    });
  }

  removeSupplierCustom(i: number) {
    if (this.invoice.supplier_custom.length > 1) {
      (<FormArray>this.newInvoiceForm.get("supplier_custom")).removeAt(i);
      this.invoice.supplier_custom.splice(i, 1);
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
    this.invoice.client_custom.push({
      client_custom_name: null,
      client_custom_content: null,
    });
  }

  removeClientCustom(i: number) {
    if (this.invoice.client_custom.length > 1) {
      (<FormArray>this.newInvoiceForm.get("client_custom")).removeAt(i);
      this.invoice.client_custom.splice(i, 1);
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
    this.invoice.services_custom.push({
      services_custom_name: null,
      services_custom_content: null,
    });
  }

  removeServicesCustom(i: number) {
    if (this.invoice.services_custom.length > 1) {
      (<FormArray>this.newInvoiceForm.get("services_custom")).removeAt(i);
      this.invoice.services_custom.splice(i, 1);
    } else {
    }
  }

  drop(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.invoice.services,
      event.previousIndex,
      event.currentIndex,
    );

    this.newInvoiceForm.value["services"] = this.invoice.services;
  }

  dropInvoiceCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.invoice.invoice_custom,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("invoice_custom")!
      .updateValueAndValidity({ onlySelf: false });

    this.newInvoiceForm.value["invoice_custom"] = this.invoice.invoice_custom;
  }

  dropSupplierCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.invoice.supplier_custom,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("supplier_custom")!
      .updateValueAndValidity({ onlySelf: false });

    this.newInvoiceForm.value["supplier_custom"] = this.invoice.supplier_custom;
  }

  dropClientCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.invoice.client_custom,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("client_custom")!
      .updateValueAndValidity({ onlySelf: false });

    this.newInvoiceForm.value["client_custom"] = this.invoice.client_custom;
  }

  dropServicesCustom(event: CdkDragDrop<FormArray>) {
    moveItemInArray(
      this.invoice.services_custom,
      event.previousIndex,
      event.currentIndex,
    );
    this.newInvoiceForm
      .get("services_custom")!
      .updateValueAndValidity({ onlySelf: false });

    this.newInvoiceForm.value["services_custom"] = this.invoice.services_custom;
  }

  printPage() {
    this.printService.printNewInvoiceForm = this.newInvoiceForm.value;
    this.printService.vat = this.vat;
    this.printService.component = "my-invoice";
    this.router.navigateByUrl("pouzivatel/tlac");
    
  }

  confirmDeleteInvoice(): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: "Naozaj chcete vymazať faktúru?",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.deleteInvoice();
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
