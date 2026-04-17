import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { NewInvoiceComponent } from "./components/new-invoice/new-invoice.component";
import { UserComponent } from "./components/user/user.component";
import { MyInvoicesComponent } from "./components/my-invoices/my-invoices.component";
import { MyInvoiceComponent } from "./components/my-invoice/my-invoice.component";
import { LoggedInGuard } from "./guards/logged-in.guard";
import { NotLoggedInGuard } from "./guards/not-logged-in.guard";
import { PrintComponent } from "./components/print/print.component";

const routes: Routes = [
  { path: "", redirectTo: "/", pathMatch: "full" },
  { path: "", component: HomeComponent, canActivate: [NotLoggedInGuard] },
  { path: "nova-faktura", component: NewInvoiceComponent },
  { path: "tlac", component: PrintComponent },
  {
    path: "pouzivatel",
    component: UserComponent,
    canActivate: [LoggedInGuard],
    children: [
      { path: "moje-faktury", component: MyInvoicesComponent },
      { path: "moja-faktura", component: MyInvoiceComponent },
      { path: "nova-faktura", component: NewInvoiceComponent },
      { path: "tlac", component: PrintComponent },
    ],
  },
  { path: "**", redirectTo: "/", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
