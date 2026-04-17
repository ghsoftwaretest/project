import { Injectable } from '@angular/core';
import {MatPaginatorIntl} from '@angular/material/paginator'
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaginatorIntlService implements MatPaginatorIntl{

  constructor() { }

  changes=new Subject<void>()

  firstPageLabel=$localize"Prvá strana";
  itemsPerPage=$localize"Počet položiek na strane";
  lastPageLabel=$localize"Posledná strana";


  getRangeLabel(page: number, pageSize: number, length: number): string {
    if (length === 0) {
      return $localize`Strana 1 z 1`;
    }
    const amountPages = Math.ceil(length / pageSize);
    return $localize`Strana ${page + 1} z ${amountPages}`;
  }
}
