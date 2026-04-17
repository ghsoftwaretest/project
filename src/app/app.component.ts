import { Component, HostListener, OnInit, inject } from '@angular/core';
import { NavigationEnd, NavigationError, NavigationStart, Router, Event } from '@angular/router';
import { LogoutService } from './services/logout.service';
import { IsLoggedInService } from './services/is-logged-in.service';
import { map, takeWhile, timer } from 'rxjs';
import { InactivityDialogComponent } from './components/inactivity-dialog/inactivity-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{

  public showDelay:boolean=true

  isLoggedIn!:boolean

  

  constructor(private router: Router,
    private dialog: MatDialog) {

    
    this.router.events.subscribe((event: Event) => {
        if (event instanceof NavigationStart) {
          this.showDelay=true
          
          

          
          
          

        }

        if (event instanceof NavigationEnd) {
          this.showDelay=false
          
        }

        if (event instanceof NavigationError) {
          
          
        }
    });
  }
  
  logoutService = inject(LogoutService)

  isLoggedInService = inject(IsLoggedInService)
  
  title = 'Fakturačný formulár';

  
  clearInactivityTimeout = this.logoutService.clearInactivityTimeout.subscribe((v)=>{
    if(v===true){
      clearTimeout(this.inactivityTimeout)
      clearTimeout(this.notificationTimeout)
      
    }
  })

  navigation:boolean = window.location.href=== ('http://localhost:4200/pouzivatel/moje-faktury' || 'http://localhost:4200/pouzivatel/moja-faktura' || 'http://localhost:4200/pouzivatel/nova-faktura' || 'http://localhost:4200/pouzivatel/tlac')

  

  inactivityTimeout: any

  notificationTimeout: any

  inactivityTimeoutNumber:number = 1200000

  inactivityTimeoutFunction=()=>{
    this.inactivityTimeout = setTimeout(()=>{
      this.logoutService.logout()
      this.isLoggedIn = false
      
    }, this.inactivityTimeoutNumber)
    this.notificationTimeout = setTimeout(()=>{
      this.notifyInactivity()
      
    }, (this.inactivityTimeoutNumber/2))
  }
  
  delayTimeoutFunction(){
    clearTimeout(this.inactivityTimeout)
    clearTimeout(this.notificationTimeout)
    this.inactivityTimeoutFunction()
  }

  @HostListener("mousemove") onMouseMove(){
    if(this.isLoggedInService.isLoggedIn){
      localStorage.setItem("activity","true");
      this.delayTimeoutFunction()
      
      localStorage.removeItem("activity")
    }
  }
  
  loadDelayTimeout(){
        localStorage.setItem("activityDialog","true");
        this.delayTimeoutFunction()
        localStorage.removeItem("activityDialog")
        
      }

    inactivityNotificationInterval:any

    setIntervalFunction(){
      this.inactivityNotificationInterval = timer(0, 1000).pipe(map(n => this.inactivityTimeoutNumber/2-n*1000), takeWhile(n => n >= 0))
    }

    notifyInactivity(){
      this.setIntervalFunction()
      const dialogRef = this.dialog.open(InactivityDialogComponent, {
        data: [
          `Z dôvodu nečinnosti budete odhlásený/á. Stlačte "Zrušiť" pre zrušenie odhlásenia. Do odhlásenia ostáva `,
          this.inactivityNotificationInterval,
          'Z dôvodu nečinnosti ste boli odhlásený/á.',
          this.inactivityTimeoutNumber/2,
        ],
      });

      dialogRef.afterClosed().subscribe(result => {
        if(!!result){
          localStorage.setItem("activityDialog", "true")
          this.delayTimeoutFunction()
          localStorage.removeItem("activityDialog")
        }
      });
    }

  ngOnInit() {

    
    if(this.isLoggedInService.isLoggedIn){
      

      
      if(!sessionStorage.getItem("tab")){
        if(!localStorage.getItem("tabs")){
          localStorage.setItem("tabs","1")
        } else {
          let tabs: number = Number(localStorage.getItem("tabs"))
          let newTabs: number = tabs + 1
          localStorage.setItem("tabs", newTabs.toString())
        }

        sessionStorage.setItem("tab", "tab")
      }
    }

    
    

    

    window.addEventListener('storage', (event) => {
      if (event.storageArea === localStorage && event.key !== "tabs") {
        let pocketbase_auth = localStorage.getItem('pocketbase_auth');
        let isLoggedIn = localStorage.getItem('isLoggedIn')

        
        if(pocketbase_auth===null || !JSON.parse(pocketbase_auth).token || isLoggedIn !== 'user'){
          this.logoutService.logout()
          
          this.isLoggedIn=false
        }

        
        else if(this.isLoggedInService.isLoggedIn===true && event.key==="activity"){
          this.delayTimeoutFunction()
          
        }

        else if(this.isLoggedInService.isLoggedIn===true && event.key==="activityDialog"){
          this.delayTimeoutFunction()
          this.dialog.closeAll()
          
        }

        
        else if(pocketbase_auth!==null && JSON.parse(pocketbase_auth).token!==null && isLoggedIn === 'user'){

          
          
          this.isLoggedInService.isLoggedIn=true
          
          this.router.navigateByUrl('/pouzivatel')
        }
      }
    });
  }
}













            
            
            
  

  
  
  
  
  
  
  
  
  
  
  
  
  

            
            
            
  
    
    

    
    
    
    
  
    
    
    
    
    
    
    
    
    
    
    
    
    
