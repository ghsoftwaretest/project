import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit{

  router=inject(Router)
  
  ngOnInit(){
    if(window.location.href==='http://localhost:4200/pouzivatel/nova-faktura'){
      this.router.navigateByUrl('/pouzivatel/nova-faktura')
    } else if (window.location.href==='http://localhost:4200/pouzivatel/tlac'){
      this.router.navigateByUrl('/pouzivatel/tlac')
    } else {
      this.router.navigateByUrl('/pouzivatel/moje-faktury')
    }

    if(window.location.href==='http://localhost:4200/pouzivatel/nova-faktura' || window.location.href==='http://localhost:4200/pouzivatel/tlac'){
    } else if(window.location.href==='http://localhost:4200/pouzivatel'){
        window.location.assign('http://localhost:4200/pouzivatel/moje-faktury')
  }
}
}