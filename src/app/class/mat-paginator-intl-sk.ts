import {Injectable} from '@angular/core';
import {MatPaginatorIntl} from '@angular/material/paginator';
import {Subject} from 'rxjs';

@Injectable()

export class MatPaginatorIntlSk implements MatPaginatorIntl {
    changes=new Subject<void>()

    firstPageLabel=$localize`Prvá strana`;
    itemsPerPageLabel=$localize`Počet položiek na strane`;
    lastPageLabel=$localize`Posledná strana`;
    nextPageLabel=$localize`Ďalšia strana`;
    previousPageLabel=$localize`Predchádzajúca strana`;
  
    getRangeLabel(page: number, pageSize: number, length: number): string {
      if (length === 0) {
        return $localize`Strana 1 z 1`;
      }
      const amountPages = Math.ceil(length / pageSize);
      return $localize`Strana ${page + 1} z ${amountPages}`;
    }
}
