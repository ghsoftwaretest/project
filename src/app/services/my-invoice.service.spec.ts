import { TestBed } from '@angular/core/testing';

import { MyInvoiceService } from './my-invoice.service';

describe('MyInvoiceService', () => {
  let service: MyInvoiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MyInvoiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
