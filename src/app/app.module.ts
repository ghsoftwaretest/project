import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { HomeComponent } from "./components/home/home.component";
import { NewInvoiceComponent } from "./components/new-invoice/new-invoice.component";
import { UserComponent } from "./components/user/user.component";
import { MyInvoicesComponent } from "./components/my-invoices/my-invoices.component";

import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MyInvoiceComponent } from "./components/my-invoice/my-invoice.component";
import { LoginComponent } from "./components/login/login.component";
import { RegistrationComponent } from "./components/registration/registration.component";
import { LoggedInService } from "./services/logged-in.service";
import { MyInvoicesService } from "./services/my-invoices.service";
import { LoginService } from "./services/login.service";
import { MyInvoiceService } from "./services/my-invoice.service";
import { LogoutComponent } from "./components/logout/logout.component";
import { RegistrationService } from "./services/registration.service";
import { IsLoggedInService } from "./services/is-logged-in.service";
import { NavigationComponent } from "./components/navigation/navigation.component";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import {} from "@angular/material";
import {
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
} from "@angular/material/core";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatCardModule } from "@angular/material/card";
import { MatRadioModule } from "@angular/material/radio";
import { MatButtonModule } from "@angular/material/button";
import { MatTabsModule } from "@angular/material/tabs";
import { PrintComponent } from "./components/print/print.component";
import { DragDropModule } from "@angular/cdk/drag-drop";
import { MatTableModule } from "@angular/material/table";
import { MatDialogModule } from "@angular/material/dialog";
import { ConfirmationDialogComponent } from "./components/confirmation-dialog/confirmation-dialog.component";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatIconModule } from "@angular/material/icon";
import { MatCheckboxModule } from "@angular/material/checkbox";
import {
  MatPaginatorIntl,
  MatPaginatorModule,
} from "@angular/material/paginator";
import { MatSortModule } from "@angular/material/sort";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatPaginatorIntlSk } from "./class/mat-paginator-intl-sk";
import { MatBadgeModule } from "@angular/material/badge";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { DateAdapter } from "@angular/material/core";
import {
  APP_DATE_FORMATS,
  CustomDateAdapter,
} from "./class/custom-date-adapter";
import { MatMenuModule } from "@angular/material/menu";
import { InactivityDialogComponent } from "./components/inactivity-dialog/inactivity-dialog.component";

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NewInvoiceComponent,
    UserComponent,
    MyInvoicesComponent,
    MyInvoiceComponent,
    LoginComponent,
    RegistrationComponent,
    LogoutComponent,
    NavigationComponent,
    PrintComponent,
    ConfirmationDialogComponent,
    InactivityDialogComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatToolbarModule,
    MatCardModule,
    MatRadioModule,
    MatButtonModule,
    MatTabsModule,
    DragDropModule,
    MatTableModule,
    MatDialogModule,
    MatSnackBarModule,
    MatIconModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatSortModule,
    MatTooltipModule,
    MatBadgeModule,
    MatProgressSpinnerModule,
    MatMenuModule,
  ],
  providers: [
    LoggedInService,
    MyInvoicesService,
    LoginService,
    MyInvoiceService,
    RegistrationService,
    IsLoggedInService,
    { provide: MAT_DATE_LOCALE, useValue: "sk-SK" },
    { provide: MatPaginatorIntl, useClass: MatPaginatorIntlSk },
    { provide: DateAdapter, useClass: CustomDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: APP_DATE_FORMATS },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
