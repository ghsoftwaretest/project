import { Component, OnInit, ViewChild, inject } from "@angular/core";
import { MatPaginator, MatPaginatorIntl } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { MatTableDataSource } from "@angular/material/table";
import { MyInvoiceService } from "src/app/services/my-invoice.service";
import { MyInvoicesService } from "src/app/services/my-invoices.service";
import { InvoiceModel } from "src/app/models/invoice.model";

@Component({
  selector: "app-my-invoices",
  templateUrl: "./my-invoices.component.html",
  styleUrls: ["./my-invoices.component.scss"],
})
export class MyInvoicesComponent implements OnInit {
  myInvoiceService = inject(MyInvoiceService);

  myInvoicesService = inject(MyInvoicesService);

  myInvoices!: any;

  id!: string;

  dataSource!: any;

  length!: number;

  filterLength!: number;

  displayedColumns: string[] = [
    "invoice_number",
    "supplier",
    "client",
    "total",
    "created",
    "updated",
  ];

  showDelay: boolean = true;

  showError: boolean = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  async readMyInvoices() {
    try {
      this.myInvoices = await this.myInvoicesService.getInvoices();

      this.showDelay = false;

      
      this.dataSource = new MatTableDataSource(this.myInvoices);
      
      this.length = this.myInvoices.length;
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
    } catch (error) {
      this.showError = true;
      this.showDelay = false;
    }
  }

  invoiceData(invoice: InvoiceModel) {
    this.myInvoiceService.invoice = invoice;
  }

  ngOnInit(): void {
    this.readMyInvoices();
  }

  filterFunction(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.filterLength = this.dataSource.filteredData.length;
  }

  isDisabled(e: HTMLElement): boolean {
    return e.scrollWidth <= e.clientWidth;
  }
}
