import { TestBed } from '@angular/core/testing';

import { NewInvoiceService } from './new-invoice.service';

describe('NewInvoiceService', () => {
  let service: NewInvoiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewInvoiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
