import { FormControl } from "@angular/forms";

export interface InvoiceListModel {
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
  items: InvoiceModel[];
}
export interface InvoiceModel {
  id: string;
  collectionId: string;
  collectionName: string;
  created: string;
  updated: string;
  invoice_number: string;
  delivery_date: Date;
  issue_date: Date;
  due_date: Date;
  invoice_custom: InvoiceCustomModel[];
  miscellaneous: string;
  supplier: string;
  supplier_street: string;
  supplier_postal: string;
  supplier_city: string;
  supplier_country: string;
  supplier_number: string;
  supplier_tax_number: string;
  supplier_vat: boolean;
  supplier_vat_number: string;
  supplier_iban: string;
  supplier_symbol: string;
  supplier_custom: SupplierCustomModel[];
  client: string;
  client_street: string;
  client_postal: string;
  client_city: string;
  client_country: string;
  client_number: string;
  client_custom: ClientCustomModel[];
  services: ServicesModel[];
  total: string;
  services_custom: ServicesCustomModel[];
  user: string;
}

export interface ServicesModel {
  services_item: string | null;
  services_unit: string | null;
  services_quantity: string | null;
  services_price: string | null;
  services_vat: string | null;
  services_price_vat: string | null;
  services_amount: string | null;
}

export interface ServicesModelControls {
  services_item: FormControl<string | null>;
  services_unit: FormControl<string | null>;
  services_quantity: FormControl<string | null>;
  services_price: FormControl<string | null>;
  services_vat: FormControl<string | null>;
  services_price_vat: FormControl<string | null>;
  services_amount: FormControl<string | null>;
}

export interface InvoiceCustomModel {
  invoice_custom_name: string | null;
  invoice_custom_content: string | null;
}

export interface InvoiceCustomModelControls {
  invoice_custom_name: FormControl<string | null>;
  invoice_custom_content: FormControl<string | null>;
}

export interface SupplierCustomModel {
  supplier_custom_name: string | null;
  supplier_custom_content: string | null;
}

export interface SupplierCustomModelControls {
  supplier_custom_name: FormControl<string | null>;
  supplier_custom_content: FormControl<string | null>;
}

export interface ClientCustomModel {
  client_custom_name: string | null;
  client_custom_content: string | null;
}

export interface ClientCustomModelControls {
  client_custom_name: FormControl<string | null>;
  client_custom_content: FormControl<string | null>;
}

export interface ServicesCustomModel {
  services_custom_name: string | null;
  services_custom_content: string | null;
}

export interface ServicesCustomModelControls {
  services_custom_name: FormControl<string | null>;
  services_custom_content: FormControl<string | null>;
}
