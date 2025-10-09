import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LayoutService } from './presentation/layout/service/layout.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `<router-outlet></router-outlet>`
})
export class AppComponent { 
  private readonly layoutService = new LayoutService();
  
  ngOnInit(){
    let darkTheme = localStorage.getItem('darkTheme'); 
    // 1. checker for dark mode
    if(darkTheme === 'true'){ 
      this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: true }));
      this.layoutService.toggleDarkMode();
    }

    // 2. if user is logged in, make a request to get user details 
  }
}
